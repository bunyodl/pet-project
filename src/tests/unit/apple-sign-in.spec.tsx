import type { QueryClient } from '@tanstack/react-query';
import { act, waitFor } from '@testing-library/react-native';

import { useAppleSignIn } from '@/features/auth-apple';
import { requestAppleCredential } from '@/features/auth-apple/api/apple-native';

import { watchAuthScreen } from '@/shared/lib/session/auth-request';
import { SESSION_COOKIE_NAME } from '@/shared/lib/session/session-cookie';
import { endSession, getSessionCookie } from '@/shared/lib/session/session-store';
import { userQueryKeys } from '@/shared/lib/user-query-keys';
import { showToast } from '@/shared/ui/show-toast';

import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import { renderHookWithProviders } from '@/tests/mocks/render-with-providers';

const mockLeave = jest.fn();

jest.mock('@/entities/user/model/hooks/use-leave-auth-flow', () => ({
    useLeaveAuthFlow: () => mockLeave,
}));
jest.mock('@/shared/ui/show-toast', () => ({ showToast: jest.fn() }));
jest.mock('@/features/auth-apple/api/apple-native', () => ({
    isAppleAvailable: () => Promise.resolve(true),
    requestAppleCredential: jest.fn(),
}));

const STUB_IDENTITY_TOKEN = 'stub-apple-identity-token';
const SUCCESS = jsonFixture('user/auth-sign-in-social/constructed-success');

const FAKE_SET_COOKIE = {
    'set-cookie': `${SESSION_COOKIE_NAME}=fake-social.fake-signature; Path=/; Max-Age=604800`,
};

const clients: QueryClient[] = [];

async function pressApple() {
    const api = mockApi().on('POST', '/auth/sign-in/social', SUCCESS);
    const hook = await renderHookWithProviders(() => useAppleSignIn('/events'));
    clients.push(hook.queryClient);
    await act(() => hook.result.current());
    return { api, queryClient: hook.queryClient };
}

describe('Apple sign-in', () => {
    afterEach(() => {
        jest.mocked(requestAppleCredential).mockReset();
        mockLeave.mockClear();
        jest.mocked(showToast).mockClear();
        for (const client of clients.splice(0)) {
            client.clear();
        }
    });

    it('posts the identity token once, seeds the session and leaves the flow', async () => {
        jest.mocked(requestAppleCredential).mockResolvedValue({
            identityToken: STUB_IDENTITY_TOKEN,
            givenName: 'Ace',
            familyName: 'Fan',
            email: null,
        });

        const { api, queryClient } = await pressApple();

        const posts = api.callsTo('POST', '/auth/sign-in/social');
        expect(posts).toHaveLength(1);
        expect(posts[0]?.body).toEqual({
            provider: 'apple',
            idToken: {
                token: STUB_IDENTITY_TOKEN,
                user: { name: { firstName: 'Ace', lastName: 'Fan' } },
            },
        });
        const user = queryClient.getQueryData(userQueryKeys.me());
        expect(user).toMatchObject({ id: '42' });
        expect(user).not.toHaveProperty('token');
        expect(mockLeave).toHaveBeenCalledWith('/events');
    });

    it('posts nothing and says so when Apple gives no identity token', async () => {
        jest.mocked(requestAppleCredential).mockResolvedValue({
            identityToken: null,
            givenName: null,
            familyName: null,
            email: null,
        });

        const { api } = await pressApple();

        expect(api.calls).toHaveLength(0);
        expect(showToast).toHaveBeenCalledWith({
            message: "We couldn't sign you in with Apple. Try again.",
            tone: 'loss',
        });
        expect(mockLeave).not.toHaveBeenCalled();
    });

    it('does nothing when the user cancels', async () => {
        jest.mocked(requestAppleCredential).mockResolvedValue('cancelled');

        const { api } = await pressApple();

        expect(api.calls).toHaveLength(0);
        expect(showToast).not.toHaveBeenCalled();
        expect(mockLeave).not.toHaveBeenCalled();
    });

    it('does not sign in after the screen is gone', async () => {
        await endSession();
        jest.mocked(requestAppleCredential).mockResolvedValue({
            identityToken: STUB_IDENTITY_TOKEN,
            givenName: null,
            familyName: null,
            email: null,
        });
        let release = () => {};
        const held = new Promise<void>(resolve => {
            release = resolve;
        });
        const api = mockApi()
            .on('POST', '/auth/sign-in/social', async () => {
                await held;
                return { ...SUCCESS, headers: FAKE_SET_COOKIE };
            })
            .on('POST', '/auth/sign-out', { json: { success: true } });
        const hook = await renderHookWithProviders(() => useAppleSignIn('/events'));
        clients.push(hook.queryClient);
        const leaveScreen = watchAuthScreen();

        let pressed: Promise<void> = Promise.resolve();
        await act(async () => {
            pressed = hook.result.current();
        });
        await waitFor(() => expect(api.callsTo('POST', '/auth/sign-in/social')).toHaveLength(1));
        leaveScreen();
        release();
        await act(async () => {
            await pressed;
        });

        await waitFor(() => expect(api.callsTo('POST', '/auth/sign-out')).toHaveLength(1));
        expect(await getSessionCookie()).toBeNull();
        expect(hook.queryClient.getQueryData(userQueryKeys.me())).toBeUndefined();
        expect(mockLeave).not.toHaveBeenCalled();
        expect(showToast).not.toHaveBeenCalled();
    });
});
