import { onlineManager } from '@tanstack/react-query';
import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import { toast } from 'sonner-native';

import { PasswordSettings } from '@/features/update-password-settings';

import { OFFLINE_ACTION_MESSAGE } from '@/shared/lib/offline/require-online';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

import { fixture } from '@/tests/mocks/fixtures';
import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import {
    createTestQueryClient,
    renderWithProviders,
} from '@/tests/mocks/render-with-providers';

jest.mock('sonner-native', () => ({
    toast: { error: jest.fn(), success: jest.fn() },
}));

const CURRENT = 'Old-pass-1!';
const NEW = 'New-pass-2!';
const USER = fixture<{ user: unknown }>('user/auth-sign-in-email/success').user;

function mockCredentialAccount() {
    return mockApi().on(
        'GET',
        '/auth/list-accounts',
        jsonFixture('user/auth-list-accounts/constructed-credential'),
    );
}

async function renderSettings() {
    const queryClient = createTestQueryClient();
    queryClient.setQueryData(userQueryKeys.me(), USER);
    await renderWithProviders(<PasswordSettings />, { queryClient });
}

async function fillAndSave(confirm = NEW) {
    await fireEvent.changeText(
        screen.getByLabelText('Current password'),
        CURRENT,
    );
    await fireEvent.changeText(screen.getByLabelText('Type new password'), NEW);
    await fireEvent.changeText(
        screen.getByLabelText('Re-type new password'),
        confirm,
    );
    await fireEvent.press(screen.getByText('Save'));
}

describe('PasswordSettings', () => {
    afterEach(() => jest.clearAllMocks());

    describe('with a password', () => {
        it('shows the three fields', async () => {
            mockCredentialAccount();
            await renderSettings();

            expect(screen.getByLabelText('Current password')).toBeTruthy();
            expect(screen.getByLabelText('Type new password')).toBeTruthy();
            expect(screen.getByLabelText('Re-type new password')).toBeTruthy();
        });

        it('sends nothing when the passwords differ', async () => {
            const api = mockCredentialAccount();
            await renderSettings();

            await fillAndSave('Other-pass-3!');

            expect(
                await screen.findByText('Passwords do not match'),
            ).toBeTruthy();
            expect(api.callsTo('POST', '/auth/change-password')).toHaveLength(
                0,
            );
        });

        it('updates the password, toasts and empties the fields', async () => {
            const api = mockCredentialAccount().on(
                'POST',
                '/auth/change-password',
                // No recording of change-password yet.
                { status: 200, json: { user: USER } },
            );
            await renderSettings();

            await fillAndSave();

            await waitFor(() =>
                expect(toast.success).toHaveBeenCalledWith('Password updated'),
            );
            expect(api.callsTo('POST', '/auth/change-password')).toHaveLength(
                1,
            );
            expect(screen.getByLabelText('Current password').props.value).toBe(
                '',
            );
            expect(screen.getByLabelText('Type new password').props.value).toBe(
                '',
            );
        });

        it('shows the error of the server inline', async () => {
            mockCredentialAccount().on('POST', '/auth/change-password', {
                status: 400,
                json: { code: 'INVALID_PASSWORD', message: 'Invalid password' },
            });
            await renderSettings();

            await fillAndSave();

            expect(await screen.findByText('Invalid password')).toBeTruthy();
            expect(toast.error).toHaveBeenCalledWith('Invalid password');
        });

        it('sends nothing offline and keeps the fields', async () => {
            const api = mockCredentialAccount();
            await renderSettings();
            onlineManager.setOnline(false);

            await fillAndSave();

            expect(toast.error).toHaveBeenCalledWith(OFFLINE_ACTION_MESSAGE);
            expect(api.callsTo('POST', '/auth/change-password')).toHaveLength(
                0,
            );
            expect(screen.getByLabelText('Current password').props.value).toBe(
                CURRENT,
            );
        });
    });

    describe('Google only', () => {
        it('emails a link that sets a first password', async () => {
            const api = mockApi()
                .on(
                    'GET',
                    '/auth/list-accounts',
                    jsonFixture(
                        'user/auth-list-accounts/constructed-google-only',
                    ),
                )
                .on('POST', '/auth/request-password-reset', {
                    status: 200,
                    json: { status: true },
                });
            await renderSettings();

            expect(
                await screen.findByText(
                    'You sign in with Google, so your account has no password yet. To set one, we will email you a link. Setting it signs you out everywhere, so sign in again after.',
                ),
            ).toBeTruthy();
            await fireEvent.press(screen.getByText('Email me a link'));

            expect(
                await screen.findByText(
                    'We sent a link to ace@example.com. Open it to set your password.',
                ),
            ).toBeTruthy();
            expect(
                api.callsTo('POST', '/auth/request-password-reset')[0]?.body,
            ).toMatchObject({ email: 'ace@example.com' });
        });
    });
});
