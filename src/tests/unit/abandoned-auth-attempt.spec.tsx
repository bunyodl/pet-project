import type { QueryClient } from '@tanstack/react-query';
import { act, fireEvent, screen, waitFor } from '@testing-library/react-native';

import { SignInForm } from '@/features/auth-sign-in';
import { useSignInRequest } from '@/features/auth-sign-in/model/hooks/use-sign-in-request';
import { useSignUpMutation } from '@/features/auth-sign-up/model/hooks/use-sign-up-mutation';

import { watchAuthScreen } from '@/shared/lib/session/auth-request';
import { SESSION_COOKIE_NAME } from '@/shared/lib/session/session-cookie';
import { endSession, getSessionCookie } from '@/shared/lib/session/session-store';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

import { fixture } from '@/tests/mocks/fixtures';
import { jsonFixture, type MockResponse, mockApi } from '@/tests/mocks/mock-api';
import { renderHookWithProviders, renderWithProviders } from '@/tests/mocks/render-with-providers';

jest.mock('expo-router', () => ({
    Link: ({ children }: { children: unknown }) => children,
    router: { setParams: jest.fn() },
    useLocalSearchParams: () => ({}),
}));
jest.mock('expo-linking', () => ({
    createURL: (path: string) => `greyball-dev://${path.replace(/^\//, '')}`,
}));
jest.mock('@/entities/user/model/hooks/use-leave-auth-flow', () => ({
    useLeaveAuthFlow: () => jest.fn(),
}));

// Fake values only.
const SET_COOKIE = {
    'set-cookie': `${SESSION_COOKIE_NAME}=fake-token.fake-signature; Path=/; Max-Age=604800`,
};
const SIGN_IN = jsonFixture('user/auth-sign-in-email/success');
// No test may create an account: constructed from the production schema.
const SIGN_UP = jsonFixture('user/auth-sign-up-email/constructed-success');
const AVAILABLE = jsonFixture('user/auth-is-username-available/constructed-available');

const clients: QueryClient[] = [];

function heldReply(reply: MockResponse) {
    let release = () => {};
    const held = new Promise<void>(resolve => {
        release = resolve;
    });
    return {
        release,
        reply: async () => {
            await held;
            return { ...reply, headers: SET_COOKIE };
        },
    };
}

describe('an auth response that arrives after leaving the screen', () => {
    // Open mutation timers keep Jest from exiting.
    afterEach(() => {
        for (const client of clients.splice(0)) {
            client.clear();
        }
    });

    beforeEach(async () => {
        await endSession();
    });

    it('does not sign in after the Sign In form is gone', async () => {
        const answer = heldReply(SIGN_IN);
        const api = mockApi()
            .on('POST', '/auth/sign-in/email', answer.reply)
            .on('POST', '/auth/sign-out', { json: { success: true } });
        const { queryClient, unmount } = await renderWithProviders(<SignInForm />);
        clients.push(queryClient);

        await fireEvent.changeText(screen.getByLabelText('Email'), 'ace@example.com');
        await fireEvent.changeText(screen.getByLabelText('Password'), 'made-up-password');
        await fireEvent.press(screen.getByText('Sign In'));
        await waitFor(() => expect(api.callsTo('POST', '/auth/sign-in/email')).toHaveLength(1));
        await unmount();
        answer.release();

        await waitFor(() => expect(api.callsTo('POST', '/auth/sign-out')).toHaveLength(1));
        await waitFor(async () => expect(await getSessionCookie()).toBeNull());
        expect(queryClient.getQueryData(userQueryKeys.me())).toBeUndefined();
    });

    it('a slow abandoned sign-in never replaces the session of a newer one', async () => {
        const abandonedCookie = `${SESSION_COOKIE_NAME}=fake-abandoned.fake-signature`;
        const liveCookie = `${SESSION_COOKIE_NAME}=fake-live.fake-signature`;
        const withCookie = (cookie: string): MockResponse => ({
            ...SIGN_IN,
            headers: { 'set-cookie': `${cookie}; Path=/; Max-Age=604800` },
        });
        let release = () => {};
        const held = new Promise<void>(resolve => {
            release = resolve;
        });
        const api = mockApi()
            .on('POST', '/auth/sign-in/email', async ({ body }) => {
                if ((body as { password: string }).password === 'slow-password') {
                    await held;
                    return withCookie(abandonedCookie);
                }
                return withCookie(liveCookie);
            })
            .on('POST', '/auth/sign-out', { json: { success: true } });
        const hook = await renderHookWithProviders(() => useSignInRequest());
        clients.push(hook.queryClient);
        const signIn = (password: string) =>
            hook.result.current.mutateAsync({
                data: { identifier: 'ace@example.com', password },
            });

        const leaveFirst = watchAuthScreen();
        let slow: Promise<unknown> = Promise.resolve();
        await act(async () => {
            slow = signIn('slow-password');
        });
        await waitFor(() => expect(api.callsTo('POST', '/auth/sign-in/email')).toHaveLength(1));
        leaveFirst();
        watchAuthScreen();
        await act(async () => {
            await signIn('fast-password');
        });
        expect(await getSessionCookie()).toBe(liveCookie);

        release();
        await act(async () => {
            await slow;
        });

        const signOuts = api.callsTo('POST', '/auth/sign-out');
        expect(signOuts).toHaveLength(1);
        expect(signOuts[0]?.headers.get('Cookie')).toBe(abandonedCookie);
        expect(await getSessionCookie()).toBe(liveCookie);
        expect(hook.queryClient.getQueryData(userQueryKeys.me())).toEqual(
            fixture<{ user: unknown }>('user/auth-sign-in-email/success').user,
        );
    });

    it('does not keep the new account signed in after the Sign Up screen is gone', async () => {
        const answer = heldReply(SIGN_UP);
        const api = mockApi()
            .on('POST', '/auth/is-username-available', AVAILABLE)
            .on('POST', '/auth/sign-up/email', answer.reply)
            .on('POST', '/auth/send-verification-email', { json: { status: true } })
            .on('POST', '/auth/sign-out', { json: { success: true } });
        const hook = await renderHookWithProviders(() => useSignUpMutation());
        clients.push(hook.queryClient);
        const leave = watchAuthScreen();

        let done: Promise<unknown> = Promise.resolve();
        await act(async () => {
            done = hook.result.current.mutateAsync({
                data: {
                    name: 'Ace Fan',
                    email: 'ace@example.com',
                    password: 'Made-up-pass1!',
                    agreed: true,
                },
            });
        });
        await waitFor(() => expect(api.callsTo('POST', '/auth/sign-up/email')).toHaveLength(1));
        leave();
        answer.release();
        await act(async () => {
            await done;
        });

        await waitFor(() => expect(api.callsTo('POST', '/auth/sign-out')).toHaveLength(1));
        await waitFor(async () => expect(await getSessionCookie()).toBeNull());
        expect(hook.queryClient.getQueryData(userQueryKeys.me())).toBeUndefined();
        await waitFor(() =>
            expect(api.callsTo('POST', '/auth/send-verification-email')).toHaveLength(1),
        );
    });
});
