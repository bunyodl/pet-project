import { waitFor } from '@testing-library/react-native';

import { useRequireAuth } from '@/entities/user/model/hooks/use-require-auth';

import { SESSION_COOKIE_NAME } from '@/shared/lib/session/session-cookie';
import {
    endSession,
    setSessionCookie,
} from '@/shared/lib/session/session-store';

import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import { renderHookWithProviders } from '@/tests/mocks/render-with-providers';

const mockRouter = { push: jest.fn() };

jest.mock('expo-router', () => ({ useRouter: () => mockRouter }));
jest.mock('@/shared/hooks/use-current-path', () => ({
    useCurrentPath: () => '/events/ufc-300',
}));

const FAKE_COOKIE = `${SESSION_COOKIE_NAME}=fake-token.fake-signature`;

beforeEach(async () => {
    jest.clearAllMocks();
    // The session store keeps the cookie in memory between tests.
    await endSession();
});

describe('useRequireAuth', () => {
    it('sends a signed-out user to sign-in', async () => {
        const { result } = await renderHookWithProviders(() =>
            useRequireAuth(),
        );

        await waitFor(() => {
            expect(result.current.requireAuth()).toBe(false);
            expect(mockRouter.push).toHaveBeenCalledWith(
                '/sign-in?redirect=%2Fevents%2Fufc-300',
            );
        });

        result.current.requireAuth({ redirectPath: '/events?mode=1' });
        expect(mockRouter.push).toHaveBeenLastCalledWith(
            '/sign-in?redirect=%2Fevents%3Fmode%3D1',
        );
    });

    it('lets a signed-in user through', async () => {
        await setSessionCookie(FAKE_COOKIE);
        mockApi().on(
            'GET',
            '/auth/get-session',
            jsonFixture('user/auth-get-session/signed-in'),
        );
        const { result } = await renderHookWithProviders(() =>
            useRequireAuth(),
        );

        await waitFor(() => expect(result.current.isAuthenticated).toBe(true));
        expect(result.current.requireAuth()).toBe(true);
        expect(mockRouter.push).not.toHaveBeenCalled();
    });
});
