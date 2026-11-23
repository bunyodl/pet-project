import { onlineManager, type QueryClient } from '@tanstack/react-query';
import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import type { ReactElement } from 'react';
import { toast } from 'sonner-native';

import { SignInForm } from '@/features/auth-sign-in';

import { OFFLINE_ACTION_MESSAGE } from '@/shared/lib/offline/require-online';

import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import { renderWithProviders } from '@/tests/mocks/render-with-providers';

const mockLeave = jest.fn();
let mockParams: Record<string, string | string[]> = {};

jest.mock('expo-router', () => ({
    Link: ({ children }: { children: unknown }) => children,
    router: { setParams: jest.fn() },
    useLocalSearchParams: () => mockParams,
}));
jest.mock('@/entities/user/model/hooks/use-leave-auth-flow', () => ({
    useLeaveAuthFlow: () => mockLeave,
}));
jest.mock('sonner-native', () => ({ toast: { error: jest.fn() } }));

const SUCCESS = jsonFixture('user/auth-sign-in-email/success');
const INVALID = jsonFixture(
    'user/auth-sign-in-email/error-invalid-credentials',
    401,
);

let client: QueryClient | undefined;

async function render(ui: ReactElement) {
    ({ queryClient: client } = await renderWithProviders(ui));
}

async function fillAndSubmit() {
    await fireEvent.changeText(
        screen.getByLabelText('E-mail or username'),
        'ace@example.com',
    );
    await fireEvent.changeText(
        screen.getByLabelText('Password'),
        'made-up-password',
    );
    await fireEvent.press(screen.getByText('Sign in'));
}

describe('SignInForm', () => {
    // Open mutation timers keep Jest from exiting.
    afterEach(() => client?.clear());

    beforeEach(() => {
        mockParams = {};
        mockLeave.mockClear();
    });

    it('asks for both fields and sends nothing when empty', async () => {
        const api = mockApi();
        await render(<SignInForm />);

        await fireEvent.press(screen.getByText('Sign in'));

        expect(
            await screen.findByText('E-mail or username is required'),
        ).toBeTruthy();
        expect(screen.getByText('Password is required')).toBeTruthy();
        expect(api.calls).toHaveLength(0);
    });

    it('leaves for the redirect path after signing in', async () => {
        mockParams = { redirect: '/events/ufc-300' };
        mockApi().on('POST', '/auth/sign-in/email', SUCCESS);
        await render(<SignInForm />);

        await fillAndSubmit();

        await waitFor(() =>
            expect(mockLeave).toHaveBeenCalledWith('/events/ufc-300'),
        );
    });

    it('sends an unsafe redirect home', async () => {
        mockParams = { redirect: ['https://evil.com', '/events'] };
        mockApi().on('POST', '/auth/sign-in/email', SUCCESS);
        await render(<SignInForm />);

        await fillAndSubmit();

        await waitFor(() => expect(mockLeave).toHaveBeenCalledWith('/'));
    });

    it('shows the API message and stays on a wrong password', async () => {
        mockApi().on('POST', '/auth/sign-in/email', INVALID);
        await render(<SignInForm />);

        await fillAndSubmit();

        expect(
            await screen.findByText('Invalid email or password'),
        ).toBeTruthy();
        expect(mockLeave).not.toHaveBeenCalled();
    });

    it('refuses offline with the offline toast and no request', async () => {
        onlineManager.setOnline(false);
        const api = mockApi();
        await render(<SignInForm />);

        await fillAndSubmit();

        await waitFor(() =>
            expect(toast.error).toHaveBeenCalledWith(OFFLINE_ACTION_MESSAGE),
        );
        expect(api.calls).toHaveLength(0);
        expect(screen.queryByRole('alert')).toBeNull();
    });
});
