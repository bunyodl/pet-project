import { onlineManager, type QueryClient } from '@tanstack/react-query';
import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import type { ReactElement } from 'react';
import { toast } from 'sonner-native';

import { ForgotPasswordForm } from '@/features/auth-forgot-password';

import { OFFLINE_ACTION_MESSAGE } from '@/shared/lib/offline/require-online';

import { mockApi } from '@/tests/mocks/mock-api';
import { renderWithProviders } from '@/tests/mocks/render-with-providers';

jest.mock('expo-router', () => ({
    Link: ({ children }: { children: unknown }) => children,
}));
jest.mock('sonner-native', () => ({ toast: { error: jest.fn() } }));

const PATH = '/auth/request-password-reset';

let client: QueryClient | undefined;

async function render(ui: ReactElement) {
    ({ queryClient: client } = await renderWithProviders(ui));
}

async function fillAndSubmit() {
    await fireEvent.changeText(
        screen.getByLabelText('E-mail'),
        'ace@example.com',
    );
    await fireEvent.press(screen.getByText('Send link'));
}

describe('ForgotPasswordForm', () => {
    // Open mutation timers keep Jest from exiting.
    afterEach(() => client?.clear());

    it('asks for the e-mail and sends nothing when empty', async () => {
        const api = mockApi();
        await render(<ForgotPasswordForm />);

        await fireEvent.press(screen.getByText('Send link'));

        expect(await screen.findByText('E-mail is required')).toBeTruthy();
        expect(api.calls).toHaveLength(0);
    });

    it('requests the link and shows the link-sent state', async () => {
        // Inline reply: only the status is read; no recording of this route.
        const api = mockApi().on('POST', PATH, { status: 200, json: {} });
        await render(<ForgotPasswordForm />);

        await fillAndSubmit();

        expect(
            await screen.findByText(
                'Password reset link has been sent to your email. Please check your inbox.',
            ),
        ).toBeTruthy();
        expect(api.callsTo('POST', PATH)[0]?.body).toEqual({
            email: 'ace@example.com',
            redirectTo: 'https://www.dev.greyball.com/reset-password',
        });
        expect(screen.queryByLabelText('E-mail')).toBeNull();
        expect(screen.queryByText('Send link')).toBeNull();
    });

    it('shows the rate-limit text on a 429', async () => {
        mockApi().on('POST', PATH, { status: 429, json: {} });
        await render(<ForgotPasswordForm />);

        await fillAndSubmit();

        expect(
            await screen.findByText(
                'Too many attempts. Please wait a moment and try again.',
            ),
        ).toBeTruthy();
    });

    it('shows the fallback text when the request gets no answer', async () => {
        mockApi().on('POST', PATH, 'network-error');
        await render(<ForgotPasswordForm />);

        await fillAndSubmit();

        expect(
            await screen.findByText(
                'Failed to send reset link. Please try again.',
            ),
        ).toBeTruthy();
    });

    it('refuses offline with the offline toast and no request', async () => {
        onlineManager.setOnline(false);
        const api = mockApi();
        await render(<ForgotPasswordForm />);

        await fillAndSubmit();

        await waitFor(() =>
            expect(toast.error).toHaveBeenCalledWith(OFFLINE_ACTION_MESSAGE),
        );
        expect(api.calls).toHaveLength(0);
        expect(screen.getByLabelText('E-mail').props.value).toBe(
            'ace@example.com',
        );
    });
});
