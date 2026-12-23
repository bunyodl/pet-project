import type { QueryClient } from '@tanstack/react-query';
import { act, waitFor } from '@testing-library/react-native';

import { useGoogleSignIn } from '@/features/auth-google';
import {
    type GoogleIdTokenProvider,
    setGoogleIdTokenProvider,
} from '@/features/auth-google/lib/google-id-token';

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

const STUB_ID_TOKEN = 'stub-google-id-token';
const SUCCESS = jsonFixture('user/auth-sign-in-social/constructed-success');

const FAKE_SET_COOKIE = {
    'set-cookie': `${SESSION_COOKIE_NAME}=fake-social.fake-signature; Path=/; Max-Age=604800`,
};

function stubProvider(reply: string | 'cancelled' = STUB_ID_TOKEN): GoogleIdTokenProvider {
    return { getIdToken: () => Promise.resolve(reply) };
}

const clients: QueryClient[] = [];

async function pressGoogle() {
    const api = mockApi().on('POST', '/auth/sign-in/social', SUCCESS);
    const hook = await renderHookWithProviders(() => useGoogleSignIn('/events'));
    clients.push(hook.queryClient);
    await act(() => hook.result.current());
    return { api, queryClient: hook.queryClient };
}

describe('Google sign-in', () => {
    afterEach(() => {
        setGoogleIdTokenProvider(null);
        mockLeave.mockClear();
        jest.mocked(showToast).mockClear();
        for (const client of clients.splice(0)) {
            client.clear();
        }
    });

    it('posts the ID token once, seeds the session and leaves the flow', async () => {
        setGoogleIdTokenProvider(stubProvider());

        const { api, queryClient } = await pressGoogle();

        const posts = api.callsTo('POST', '/auth/sign-in/social');
        expect(posts).toHaveLength(1);
        expect(posts[0]?.body).toEqual({
            provider: 'google',
            idToken: { token: STUB_ID_TOKEN },
        });
        const user = queryClient.getQueryData(userQueryKeys.me());
        expect(user).toMatchObject({ id: '42' });
        expect(user).not.toHaveProperty('token');
        expect(mockLeave).toHaveBeenCalledWith('/events');
    });

    it('posts nothing when the user cancels', async () => {
        setGoogleIdTokenProvider(stubProvider('cancelled'));

        const { api } = await pressGoogle();

        expect(api.calls).toHaveLength(0);
        expect(mockLeave).not.toHaveBeenCalled();
        expect(showToast).not.toHaveBeenCalled();
    });

    it('posts nothing and says so when no provider is set', async () => {
        const { api } = await pressGoogle();

        expect(api.calls).toHaveLength(0);
        expect(showToast).toHaveBeenCalledWith({
            message: "Sign in with Google isn't available yet.",
            tone: 'loss',
        });
        expect(mockLeave).not.toHaveBeenCalled();
    });

    it('does not sign in after the screen is gone', async () => {
        await endSession();
        setGoogleIdTokenProvider(stubProvider());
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
        const hook = await renderHookWithProviders(() => useGoogleSignIn('/events'));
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
