import { onlineManager, type QueryClient } from '@tanstack/react-query';
import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import { WifiOff } from 'lucide-react-native';
import type { ReactElement } from 'react';

import { SignUpForm } from '@/features/auth-sign-up';

import { OFFLINE_ACTION_MESSAGE } from '@/shared/lib/offline/require-online';
import { showToast } from '@/shared/ui/show-toast';

import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import { renderWithProviders } from '@/tests/mocks/render-with-providers';

const mockReplace = jest.fn();

jest.mock('expo-router', () => ({
    Link: ({ children }: { children: unknown }) => children,
    useRouter: () => ({ replace: mockReplace }),
}));
jest.mock('@/entities/user/model/hooks/use-leave-auth-flow', () => ({
    useLeaveAuthFlow: () => jest.fn(),
}));
jest.mock('@/shared/ui/show-toast', () => ({ showToast: jest.fn() }));

const SIGN_UP = '/auth/sign-up/email';
const CHECK = '/auth/is-username-available';
// No recording of a sign-up answer: no test may create an account.
const SUCCESS = jsonFixture('user/auth-sign-up-email/constructed-success');
const AVAILABLE = jsonFixture(
    'user/auth-is-username-available/constructed-available',
);
const TAKEN = jsonFixture('user/auth-is-username-available/constructed-taken');

let client: QueryClient | undefined;

async function render(ui: ReactElement) {
    ({ queryClient: client } = await renderWithProviders(ui));
}

async function fill(password = 'Made-up-pass1!') {
    await fireEvent.changeText(screen.getByLabelText('Name'), 'Ace Fan');
    await fireEvent.changeText(
        screen.getByLabelText('Email'),
        'ace@example.com',
    );
    await fireEvent.changeText(screen.getByLabelText('Password'), password);
}

async function agreeAndSubmit() {
    await fireEvent.press(screen.getByRole('checkbox'));
    await fireEvent.press(
        screen.getByRole('button', { name: 'Create Account' }),
    );
}

describe('SignUpForm', () => {
    // Open timers keep Jest from exiting.
    afterEach(() => client?.clear());

    beforeEach(() => {
        mockReplace.mockClear();
        onlineManager.setOnline(true);
    });

    it('sends nothing until the terms box is ticked', async () => {
        const api = mockApi();
        await render(<SignUpForm redirectTo="/" />);

        await fill();
        await fireEvent.press(
            screen.getByRole('button', { name: 'Create Account' }),
        );

        expect(api.calls).toHaveLength(0);
    });

    it('blocks a 7-character password and allows 8 with a letter and number', async () => {
        const api = mockApi()
            .on('POST', CHECK, AVAILABLE)
            .on('POST', SIGN_UP, SUCCESS);
        await render(<SignUpForm redirectTo="/" />);

        await fill('abcde12');
        await agreeAndSubmit();

        expect(
            await screen.findByText('Password must be at least 8 characters'),
        ).toBeTruthy();
        expect(api.callsTo('POST', SIGN_UP)).toHaveLength(0);

        await fireEvent.changeText(
            screen.getByLabelText('Password'),
            'abcdef12',
        );
        await fireEvent.press(
            screen.getByRole('button', { name: 'Create Account' }),
        );

        await waitFor(() =>
            expect(mockReplace).toHaveBeenCalledWith({
                pathname: '/verify-email',
                params: { email: 'ace@example.com' },
            }),
        );
        expect(api.callsTo('POST', SIGN_UP)).toHaveLength(1);
    });

    it('sends one request for a double tap', async () => {
        const api = mockApi()
            .on('POST', CHECK, AVAILABLE)
            .on('POST', SIGN_UP, SUCCESS);
        await render(<SignUpForm redirectTo="/" />);

        await fill();
        await agreeAndSubmit();
        await fireEvent.press(
            screen.getByRole('button', { name: 'Create Account' }),
        );

        await waitFor(() => expect(mockReplace).toHaveBeenCalled());
        expect(api.callsTo('POST', SIGN_UP)).toHaveLength(1);
    });

    it('offers sign in when the e-mail is already used', async () => {
        mockApi()
            .on('POST', CHECK, AVAILABLE)
            .on('POST', SIGN_UP, {
                status: 422,
                json: {
                    code: 'USER_ALREADY_EXISTS',
                    message: 'User already exists',
                },
            });
        await render(<SignUpForm redirectTo="/" />);

        await fill();
        await agreeAndSubmit();

        expect(
            await screen.findByText(
                'That email is already in use. Sign in instead.',
            ),
        ).toBeTruthy();
        expect(screen.getByRole('link', { name: 'Sign In' })).toBeTruthy();
        expect(mockReplace).not.toHaveBeenCalled();
    });

    it('shows the retry message when no username is free', async () => {
        mockApi().on('POST', CHECK, TAKEN);
        await render(<SignUpForm redirectTo="/" />);

        await fill();
        await agreeAndSubmit();

        expect(
            await screen.findByText("Couldn't create your account. Try again."),
        ).toBeTruthy();
    });

    it('refuses offline with the offline toast, keeping the values', async () => {
        onlineManager.setOnline(false);
        const api = mockApi();
        await render(<SignUpForm redirectTo="/" />);

        await fill();
        await agreeAndSubmit();

        await waitFor(() =>
            expect(showToast).toHaveBeenCalledWith({
                message: OFFLINE_ACTION_MESSAGE,
                icon: WifiOff,
            }),
        );
        expect(api.calls).toHaveLength(0);
        expect(screen.getByLabelText('Name').props.value).toBe('Ace Fan');
    });
});
