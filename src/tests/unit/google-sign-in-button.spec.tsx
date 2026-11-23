import { fireEvent, screen, waitFor } from '@testing-library/react-native';

import { GoogleSignInButton } from '@/features/auth-google';

import { featureFlags } from '@/shared/config/feature-flags/registry';

import { mockApi } from '@/tests/mocks/mock-api';
import { renderWithProviders } from '@/tests/mocks/render-with-providers';

const REAL_API = {
    development: 'api',
    preview: 'api',
    production: 'api',
} as const;

jest.mock('expo-router', () => ({
    router: { setParams: jest.fn() },
    useLocalSearchParams: () => ({}),
}));

describe('GoogleSignInButton', () => {
    afterEach(() => jest.restoreAllMocks());

    it('renders nothing while the flag is off', async () => {
        await renderWithProviders(<GoogleSignInButton />);

        expect(screen.queryByText('Continue with Google')).toBeNull();
        expect(screen.queryByText('or')).toBeNull();
    });

    it('shows the fallback message when pressed, with no request', async () => {
        jest.replaceProperty(featureFlags, 'googleSignIn', REAL_API);
        const api = mockApi();
        await renderWithProviders(<GoogleSignInButton />);

        expect(screen.getByText('or')).toBeTruthy();
        await fireEvent.press(screen.getByText('Continue with Google'));

        await waitFor(() =>
            expect(
                screen.getByText(
                    "We couldn't sign you in with Google. Please try again.",
                ),
            ).toBeTruthy(),
        );
        expect(api.calls).toHaveLength(0);
    });
});
