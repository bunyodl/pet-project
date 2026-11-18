import { act, waitFor } from '@testing-library/react-native';

import { SESSION_COOKIE_NAME } from '@/shared/lib/session/session-cookie';
import {
    endSession,
    setSessionCookie,
} from '@/shared/lib/session/session-store';
import { useGetCurrentUser } from '@/shared/lib/session/use-get-current-user';
import {
    useRedirectIfSignedIn,
    useRequireSessionPage,
} from '@/shared/lib/session/use-session-guards';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import { renderHookWithProviders } from '@/tests/mocks/render-with-providers';

const mockRouter = {
    replace: jest.fn(),
    push: jest.fn(),
    back: jest.fn(),
    canGoBack: jest.fn(),
};

jest.mock('expo-router', () => ({ useRouter: () => mockRouter }));
jest.mock('@/shared/hooks/use-current-path', () => ({
    useCurrentPath: () => '/me/settings?tab=password',
}));

const FAKE_COOKIE = `${SESSION_COOKIE_NAME}=fake-token.fake-signature`;

async function signIn() {
    await setSessionCookie(FAKE_COOKIE);
    mockApi().on(
        'GET',
        '/auth/get-session',
        jsonFixture('user/auth-get-session/signed-in'),
    );
}

beforeEach(async () => {
    jest.clearAllMocks();
    // The session store keeps the cookie in memory between tests.
    await endSession();
});

describe('useRequireSessionPage', () => {
    it('sends a signed-out visitor to sign-in with the current path', async () => {
        const { result } = await renderHookWithProviders(() =>
            useRequireSessionPage(),
        );

        await waitFor(() =>
            expect(mockRouter.replace).toHaveBeenCalledWith(
                '/sign-in?redirect=%2Fme%2Fsettings%3Ftab%3Dpassword',
            ),
        );
        expect(result.current.state).toBe('pending');
    });

    it('renders the screen for a signed-in user', async () => {
        await signIn();
        const { result } = await renderHookWithProviders(() =>
            useRequireSessionPage(),
        );

        await waitFor(() => expect(result.current.state).toBe('signed-in'));
        expect(mockRouter.replace).not.toHaveBeenCalled();
    });
});

describe('useRedirectIfSignedIn', () => {
    it('sends a visitor signed in on arrival back', async () => {
        await signIn();
        mockRouter.canGoBack.mockReturnValue(true);
        await renderHookWithProviders(() => useRedirectIfSignedIn());

        await waitFor(() => expect(mockRouter.back).toHaveBeenCalled());
        expect(mockRouter.replace).not.toHaveBeenCalled();
    });

    it('leaves the redirect to the form when the user signs in here', async () => {
        const { result, queryClient } = await renderHookWithProviders(() => {
            useRedirectIfSignedIn();
            return useGetCurrentUser().data;
        });
        // Waits for the screen to have seen "signed out", not just the
        // cache: TanStack tells observers in a later batch.
        await waitFor(() => expect(result.current).toBeNull());

        await act(async () => {
            queryClient.setQueryData(userQueryKeys.me(), { id: '42' });
        });

        expect(mockRouter.back).not.toHaveBeenCalled();
        expect(mockRouter.replace).not.toHaveBeenCalled();
    });
});
