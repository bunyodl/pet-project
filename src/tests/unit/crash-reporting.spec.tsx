import { act } from '@testing-library/react-native';

import { CrashUserSync } from '@/app-shell/providers/crash-user-sync';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import {
    captureError,
    setCrashUser,
} from '@/shared/lib/crash-reporting/crash-reporting';
import { scrubBreadcrumb, scrubData } from '@/shared/lib/crash-reporting/scrub';
import { SESSION_COOKIE_NAME } from '@/shared/lib/session/session-cookie';
import {
    endSession,
    setSessionCookie,
} from '@/shared/lib/session/session-store';

import {
    createTestQueryClient,
    renderWithProviders,
} from '@/tests/mocks/render-with-providers';

const mockSentry = {
    init: jest.fn(),
    captureException: jest.fn(() => '0123456789abcdef0123456789abcdef'),
    setUser: jest.fn(),
};

jest.mock('@sentry/react-native', () => ({
    ...mockSentry,
    setTag: jest.fn(),
    getClient: jest.fn(),
    reactNativeErrorHandlersIntegration: jest.fn(),
    breadcrumbsIntegration: jest.fn(),
}));
jest.mock('@/shared/config/env', () => ({
    env: {
        ...jest.requireActual<typeof import('@/shared/config/env')>(
            '@/shared/config/env',
        ).env,
        EXPO_PUBLIC_SENTRY_DSN: 'https://abc123@o1.ingest.sentry.io/42',
    },
}));
jest.mock('@/shared/config/feature-flags/is-feature-enabled', () => ({
    isFeatureEnabled: jest.fn(() => false),
}));
jest.mock('expo-router', () => ({
    ...jest.requireActual('expo-router'),
    usePathname: () => '/events',
}));

const crashReportingFlag = jest.mocked(isFeatureEnabled);

describe('crash reporting', () => {
    it('sends nothing while the flag is off', () => {
        expect(captureError(new Error('boom'))).toBeNull();
        setCrashUser('user-1');

        expect(mockSentry.init).not.toHaveBeenCalled();
        expect(mockSentry.captureException).not.toHaveBeenCalled();
        expect(mockSentry.setUser).not.toHaveBeenCalled();
    });

    it('drops a token in a URL query and a password key', () => {
        expect(
            scrubBreadcrumb({
                message: 'GET https://dev.api.greyball.com/events?token=abc',
                data: { url: '/users/me?token=abc', password: 'secret' },
            }),
        ).toEqual({
            message: 'GET https://dev.api.greyball.com/events',
            data: { url: '/users/me' },
        });
        expect(
            scrubData({ form: { password: 'secret', city: 'Austin' } }),
        ).toEqual({ form: { city: 'Austin' } });
    });

    it('clears the user id on sign-out', async () => {
        crashReportingFlag.mockReturnValue(true);
        await setSessionCookie(`${SESSION_COOKIE_NAME}=fake-token.signature`);
        const queryClient = createTestQueryClient();
        queryClient.setQueryData(['user', 'me'], { id: 'user-7' });

        await renderWithProviders(<CrashUserSync />, { queryClient });

        expect(mockSentry.init).toHaveBeenCalledTimes(1);
        expect(mockSentry.setUser).toHaveBeenLastCalledWith({ id: 'user-7' });

        await act(() => endSession());

        expect(mockSentry.setUser).toHaveBeenLastCalledWith(null);
    });
});
