import type { QueryClient } from '@tanstack/react-query';
import { fireEvent, screen } from '@testing-library/react-native';
import type { ReactElement } from 'react';

import { ForgotPasswordFlow } from '@/features/auth-forgot-password';

import { mockApi } from '@/tests/mocks/mock-api';
import { renderWithProviders } from '@/tests/mocks/render-with-providers';

const PATH = '/auth/request-password-reset';
const SENT_COPY = 'reset link is on its way. It expires in 30 minutes.';

let client: QueryClient | undefined;

async function render(ui: ReactElement) {
    ({ queryClient: client } = await renderWithProviders(ui));
}

async function fillAndSubmit() {
    await fireEvent.changeText(
        screen.getByLabelText('Email'),
        'ace@example.com',
    );
    await fireEvent.press(screen.getByText('Send Reset Link'));
}

describe('ForgotPasswordFlow', () => {
    afterEach(() => client?.clear());

    it('asks for a valid email and sends nothing when it is not one', async () => {
        const api = mockApi();
        await render(<ForgotPasswordFlow />);

        await fireEvent.changeText(screen.getByLabelText('Email'), 'ace@');
        await fireEvent.press(screen.getByText('Send Reset Link'));

        expect(
            await screen.findByText(
                'Enter a valid email address, like name@example.com.',
            ),
        ).toBeTruthy();
        expect(api.calls).toHaveLength(0);
    });

    it('requests the link and shows the link-sent state', async () => {
        const api = mockApi().on('POST', PATH, { status: 200, json: {} });
        await render(<ForgotPasswordFlow />);

        await fillAndSubmit();

        expect(await screen.findByText('Link Sent')).toBeTruthy();
        expect(screen.getByText(/ace@example.com/)).toBeTruthy();
        expect(api.callsTo('POST', PATH)[0]?.body).toEqual({
            email: 'ace@example.com',
            redirectTo: 'https://www.dev.greyball.com/reset-password',
        });
    });

    it('shows the same link-sent copy when the request is refused', async () => {
        mockApi().on('POST', PATH, {
            status: 404,
            json: { message: 'User not found' },
        });
        await render(<ForgotPasswordFlow />);

        await fillAndSubmit();

        expect(await screen.findByText('Link Sent')).toBeTruthy();
        expect(screen.getByText(new RegExp(SENT_COPY))).toBeTruthy();
        expect(screen.queryByText('User not found')).toBeNull();
    });

    it('shows a retry banner on 429 and 5xx and stays on the form', async () => {
        mockApi().on('POST', PATH, { status: 503, json: {} });
        await render(<ForgotPasswordFlow />);

        await fillAndSubmit();

        expect(
            await screen.findByText(
                "We couldn't send the link right now. Try again in a moment.",
            ),
        ).toBeTruthy();
        expect(screen.queryByText('Link Sent')).toBeNull();
    });
});
