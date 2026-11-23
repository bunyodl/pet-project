import { onlineManager, type QueryClient } from '@tanstack/react-query';
import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import type { ReactElement } from 'react';
import { toast } from 'sonner-native';

import { SignUpForm } from '@/features/auth-sign-up';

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

const PASSWORD = 'Made-up-pass1!';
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

async function fill(confirm = PASSWORD) {
    await fireEvent.changeText(screen.getByLabelText('Username'), 'ace_fan');
    await fireEvent.changeText(
        screen.getByLabelText('E-mail'),
        'ace@example.com',
    );
    await fireEvent.changeText(screen.getByLabelText('Password'), PASSWORD);
    await fireEvent.changeText(
        screen.getByLabelText('Confirm Password'),
        confirm,
    );
}

describe('SignUpForm', () => {
    // Open timers keep Jest from exiting.
    afterEach(() => client?.clear());

    beforeEach(() => {
        mockParams = {};
        mockLeave.mockClear();
    });

    it('asks for all four fields and sends nothing when empty', async () => {
        const api = mockApi();
        await render(<SignUpForm />);

        await fireEvent.press(screen.getByRole('button', { name: 'Sign up' }));

        expect(await screen.findByText('Username is required')).toBeTruthy();
        expect(screen.getByText('E-mail is required')).toBeTruthy();
        expect(screen.getByText('Password is required')).toBeTruthy();
        expect(screen.getByText('Please confirm your password')).toBeTruthy();
        expect(api.calls).toHaveLength(0);
    });

    it('rejects passwords that differ', async () => {
        const api = mockApi();
        await render(<SignUpForm />);

        await fill('Another-pass2?');
        await fireEvent.press(screen.getByRole('button', { name: 'Sign up' }));

        expect(await screen.findByText('Passwords do not match')).toBeTruthy();
        expect(api.callsTo('POST', SIGN_UP)).toHaveLength(0);
    });

    it('leaves for the redirect path after signing up', async () => {
        mockParams = { redirect: '/events/ufc-300' };
        mockApi().on('POST', SIGN_UP, SUCCESS).on('POST', CHECK, AVAILABLE);
        await render(<SignUpForm />);

        await fill();
        await fireEvent.press(screen.getByRole('button', { name: 'Sign up' }));

        await waitFor(() =>
            expect(mockLeave).toHaveBeenCalledWith('/events/ufc-300'),
        );
    });

    it('reports a taken username on submit without signing up', async () => {
        const api = mockApi()
            .on('POST', SIGN_UP, SUCCESS)
            .on('POST', CHECK, TAKEN);
        await render(<SignUpForm />);

        await fill();
        // The availability check answers after the typing pause.
        await waitFor(() => expect(api.callsTo('POST', CHECK)).toHaveLength(1));
        await screen.findByText('This username is already taken');
        await fireEvent.press(screen.getByRole('button', { name: 'Sign up' }));

        await waitFor(() =>
            expect(
                screen.getAllByText('This username is already taken'),
            ).toHaveLength(1),
        );
        expect(api.callsTo('POST', SIGN_UP)).toHaveLength(0);
        expect(mockLeave).not.toHaveBeenCalled();
    });

    it('refuses offline with the offline toast and no request', async () => {
        onlineManager.setOnline(false);
        const api = mockApi();
        await render(<SignUpForm />);

        await fill();
        await fireEvent.press(screen.getByRole('button', { name: 'Sign up' }));

        await waitFor(() =>
            expect(toast.error).toHaveBeenCalledWith(OFFLINE_ACTION_MESSAGE),
        );
        expect(api.calls).toHaveLength(0);
        expect(screen.queryByRole('alert')).toBeNull();
    });
});
