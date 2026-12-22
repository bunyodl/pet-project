import { PortalHost } from '@rn-primitives/portal';
import { onlineManager } from '@tanstack/react-query';
import { act, fireEvent, screen, waitFor } from '@testing-library/react-native';
import type { ReactElement, ReactNode } from 'react';
import { toast } from 'sonner-native';

import { ChangePasswordSheet } from '@/features/security-settings';

import { userQueryKeys } from '@/shared/lib/user-query-keys';
import { NEEDS_CONNECTION_MESSAGE } from '@/shared/ui/offline-disabled-button';

import { fixture } from '@/tests/mocks/fixtures';
import {
    jsonFixture,
    type MockResponse,
    mockApi,
} from '@/tests/mocks/mock-api';
import {
    createTestQueryClient,
    renderWithProviders,
} from '@/tests/mocks/render-with-providers';

jest.mock('sonner-native', () => ({
    toast: {
        error: jest.fn(),
        success: jest.fn(),
        custom: jest.fn(),
        dismiss: jest.fn(),
    },
}));

const CURRENT = 'Old-pass-1!';
const NEW = 'New-pass-2!';
const USER = fixture<{ user: unknown }>('user/auth-sign-in-email/success').user;
const toastCustom = jest.mocked(toast.custom);

function Overlays({ children }: { children: ReactNode }) {
    return (
        <>
            {children}
            <PortalHost />
        </>
    );
}

function toastMessages() {
    return toastCustom.mock.calls.map(
        ([element]) =>
            (element as ReactElement<{ message: string }>).props.message,
    );
}

function mockCredentialAccount() {
    return mockApi().on(
        'GET',
        '/auth/list-accounts',
        jsonFixture('user/auth-list-accounts/constructed-credential'),
    );
}

async function renderSheet() {
    const onOpenChange = jest.fn();
    const queryClient = createTestQueryClient();
    queryClient.setQueryData(userQueryKeys.me(), USER);
    await renderWithProviders(
        <ChangePasswordSheet open onOpenChange={onOpenChange} />,
        { queryClient, wrapper: Overlays },
    );
    return { onOpenChange };
}

async function fill(confirm = NEW) {
    await fireEvent.changeText(
        await screen.findByLabelText('Current password'),
        CURRENT,
    );
    await fireEvent.changeText(screen.getByLabelText('New password'), NEW);
    await fireEvent.changeText(
        screen.getByLabelText('Confirm new password'),
        confirm,
    );
}

const submit = () => fireEvent.press(screen.getByText('Update Password'));

describe('ChangePasswordSheet', () => {
    afterEach(() => jest.clearAllMocks());

    describe('with a password', () => {
        it('shows the three fields', async () => {
            mockCredentialAccount();
            await renderSheet();

            expect(
                await screen.findByLabelText('Current password'),
            ).toBeTruthy();
            expect(screen.getByLabelText('New password')).toBeTruthy();
            expect(screen.getByLabelText('Confirm new password')).toBeTruthy();
        });

        it('sends nothing when the passwords differ', async () => {
            const api = mockCredentialAccount();
            await renderSheet();

            await fill('Other-pass-3!');
            await submit();

            expect(
                await screen.findByText('Passwords don’t match yet.'),
            ).toBeTruthy();
            expect(api.callsTo('POST', '/auth/change-password')).toHaveLength(
                0,
            );
        });

        it('updates the password once, toasts and closes', async () => {
            let answer: (reply: MockResponse) => void = () => undefined;
            const api = mockCredentialAccount().on(
                'POST',
                '/auth/change-password',
                () =>
                    new Promise<MockResponse>(resolve => {
                        answer = resolve;
                    }),
            );
            const { onOpenChange } = await renderSheet();

            await fill();
            const button = screen.getByRole('button', {
                name: 'Update Password',
            });
            await fireEvent.press(button);
            await fireEvent.press(button);
            // No recording of change-password yet.
            await act(async () =>
                answer({ status: 200, json: { user: USER } }),
            );

            await waitFor(() =>
                expect(onOpenChange).toHaveBeenCalledWith(false),
            );
            expect(toastMessages()).toEqual(['Password updated']);
            expect(api.callsTo('POST', '/auth/change-password')).toHaveLength(
                1,
            );
            expect(
                api.callsTo('POST', '/auth/change-password')[0]?.body,
            ).toEqual({
                currentPassword: CURRENT,
                newPassword: NEW,
                revokeOtherSessions: true,
            });
        });

        it('says so under the field when the current password is wrong', async () => {
            mockCredentialAccount().on('POST', '/auth/change-password', {
                status: 400,
                json: { code: 'INVALID_PASSWORD', message: 'Invalid password' },
            });
            const { onOpenChange } = await renderSheet();

            await fill();
            await submit();

            expect(
                await screen.findByText('That password isn’t right.'),
            ).toBeTruthy();
            expect(toast.error).not.toHaveBeenCalled();
            expect(onOpenChange).not.toHaveBeenCalled();
        });

        it('shows any other error of the server in the sheet', async () => {
            mockCredentialAccount().on('POST', '/auth/change-password', {
                status: 400,
                json: {
                    code: 'PASSWORD_TOO_SHORT',
                    message: 'Password too short',
                },
            });
            await renderSheet();

            await fill();
            await submit();

            expect(await screen.findByText('Password too short')).toBeTruthy();
        });

        it('sends nothing offline and keeps the fields', async () => {
            const api = mockCredentialAccount();
            await renderSheet();
            await fill();
            await act(async () => onlineManager.setOnline(false));

            await submit();

            expect(toastMessages()).toEqual([NEEDS_CONNECTION_MESSAGE]);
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
            await renderSheet();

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
