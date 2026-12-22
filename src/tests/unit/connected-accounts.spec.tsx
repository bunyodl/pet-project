import { onlineManager } from '@tanstack/react-query';
import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import { WifiOff } from 'lucide-react-native';

import { ConnectedAccounts } from '@/features/auth-google';

import { enabledFeatures } from '@/shared/config/feature-flags/enabled-features';
import { OFFLINE_ACTION_MESSAGE } from '@/shared/lib/offline/require-online';
import { showToast } from '@/shared/ui/show-toast';

import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import { renderWithProviders } from '@/tests/mocks/render-with-providers';

jest.mock('expo-router', () => ({
    router: { setParams: jest.fn() },
    useLocalSearchParams: () => ({}),
}));
jest.mock('@/shared/ui/show-toast', () => ({ showToast: jest.fn() }));

const LIST = jsonFixture('user/auth-list-accounts/constructed-google-only');

function mockGoogleLinked() {
    return mockApi().on('GET', '/auth/list-accounts', LIST);
}

describe('ConnectedAccounts', () => {
    afterEach(() => jest.restoreAllMocks());

    it('renders nothing and requests nothing while the flag is off', async () => {
        const api = mockGoogleLinked();
        await renderWithProviders(<ConnectedAccounts />);

        expect(screen.queryByText('Connected accounts')).toBeNull();
        expect(api.callsTo('GET', '/auth/list-accounts')).toHaveLength(0);
    });

    describe('flag on', () => {
        beforeEach(() =>
            jest.replaceProperty(enabledFeatures, 'googleSignIn', true),
        );

        it('disconnects Google and loads the accounts again', async () => {
            const api = mockGoogleLinked().on('POST', '/auth/unlink-account', {
                // No recording of unlink-account yet.
                status: 200,
                json: { status: true },
            });
            await renderWithProviders(<ConnectedAccounts />);

            expect(await screen.findByText('Connected')).toBeTruthy();
            await fireEvent.press(screen.getByText('Disconnect'));

            await waitFor(() =>
                expect(api.callsTo('GET', '/auth/list-accounts')).toHaveLength(
                    2,
                ),
            );
            expect(
                api.callsTo('POST', '/auth/unlink-account')[0]?.body,
            ).toEqual({ accountId: 'fake-account-google' });
        });

        it('shows the reason when the last sign-in way cannot go', async () => {
            mockGoogleLinked().on('POST', '/auth/unlink-account', {
                status: 400,
                json: { code: 'FAILED_TO_UNLINK_LAST_ACCOUNT' },
            });
            await renderWithProviders(<ConnectedAccounts />);

            await fireEvent.press(await screen.findByText('Disconnect'));

            expect(
                await screen.findByText(
                    'This is your only way to sign in. Set a password in Password Settings first.',
                ),
            ).toBeTruthy();
        });

        it('sends nothing offline and shows the offline toast', async () => {
            const api = mockGoogleLinked();
            await renderWithProviders(<ConnectedAccounts />);
            await screen.findByText('Disconnect');
            onlineManager.setOnline(false);

            await fireEvent.press(screen.getByText('Disconnect'));

            expect(showToast).toHaveBeenCalledWith({
                message: OFFLINE_ACTION_MESSAGE,
                icon: WifiOff,
            });
            expect(api.callsTo('POST', '/auth/unlink-account')).toHaveLength(0);
        });
    });
});
