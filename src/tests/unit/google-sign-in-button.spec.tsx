import { fireEvent, screen, waitFor } from '@testing-library/react-native';

import { GoogleSignInButton } from '@/features/auth-google';

import { enabledFeatures } from '@/shared/config/feature-flags/enabled-features';

import { mockApi } from '@/tests/mocks/mock-api';
import { renderWithProviders } from '@/tests/mocks/render-with-providers';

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
        jest.replaceProperty(enabledFeatures, 'googleSignIn', true);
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
