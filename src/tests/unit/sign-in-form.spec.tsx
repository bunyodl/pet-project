import type { QueryClient } from '@tanstack/react-query';
import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import type { ReactElement } from 'react';

import { SignInForm } from '@/features/auth-sign-in';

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
        screen.getByLabelText('Email'),
        'ace@example.com',
    );
    await fireEvent.changeText(
        screen.getByLabelText('Password'),
        'made-up-password',
    );
    await fireEvent.press(screen.getByText('Sign In'));
}

describe('SignInForm', () => {
    // Open mutation timers keep Jest from exiting.
    afterEach(() => client?.clear());

    beforeEach(() => {
        mockParams = {};
        mockLeave.mockClear();
    });

    it('shows the error banner on wrong credentials and keeps the email', async () => {
        mockApi().on('POST', '/auth/sign-in/email', INVALID);
        await render(<SignInForm />);

        await fillAndSubmit();

        expect(
            await screen.findByText('Invalid email or password'),
        ).toBeTruthy();
        expect(screen.getByLabelText('Email').props.value).toBe(
            'ace@example.com',
        );
        expect(screen.getByLabelText('Password').props.value).toBe('');
        expect(mockLeave).not.toHaveBeenCalled();
    });

    it('leaves for the return path after signing in', async () => {
        mockParams = { redirect: '/events/ufc-300' };
        mockApi().on('POST', '/auth/sign-in/email', SUCCESS);
        await render(<SignInForm />);

        await fillAndSubmit();

        await waitFor(() =>
            expect(mockLeave).toHaveBeenCalledWith('/events/ufc-300'),
        );
    });

    it('sends an external return path home', async () => {
        mockParams = { redirect: ['https://evil.com', '/events'] };
        mockApi().on('POST', '/auth/sign-in/email', SUCCESS);
        await render(<SignInForm />);

        await fillAndSubmit();

        await waitFor(() => expect(mockLeave).toHaveBeenCalledWith('/'));
    });
});
