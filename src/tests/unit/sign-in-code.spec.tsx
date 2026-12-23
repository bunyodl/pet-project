import type { QueryClient } from '@tanstack/react-query';
import { act, fireEvent, screen, waitFor } from '@testing-library/react-native';

import { SignInForm } from '@/features/auth-sign-in';
import { useSignInMutation } from '@/features/auth-sign-in/model/hooks/use-sign-in-mutation';
import { SignInCodeForm, SignInCodeGate } from '@/features/auth-sign-in-code';

import { isTrustedDevice } from '@/shared/api/mock/sign-in-code/get-sign-in-code';
import { clearPendingSignIn } from '@/shared/api/mock/sign-in-code/pending-sign-in';
import { startEnrollment, verifyCode } from '@/shared/api/mock/two-factor/get-two-factor';
import { decodeSetupKey } from '@/shared/api/mock/two-factor/setup-key';
import { totpCode } from '@/shared/api/mock/two-factor/totp';
import { routes } from '@/shared/config/routes';

import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import { renderHookWithProviders, renderWithProviders } from '@/tests/mocks/render-with-providers';

const mockPush = jest.fn();
const mockLeave = jest.fn();
const mockBack = jest.fn();
let mockSource = 'mock';

jest.mock('expo-router', () => ({
    Link: ({ children }: { children: unknown }) => children,
    Redirect: () => null,
    router: {
        push: (...args: unknown[]) => mockPush(...args),
        setParams: jest.fn(),
    },
    useLocalSearchParams: () => ({}),
    useRouter: () => ({
        push: mockPush,
        back: (...args: unknown[]) => mockBack(...args),
        canGoBack: () => true,
        replace: jest.fn(),
    }),
}));
jest.mock('@/entities/user/model/hooks/use-leave-auth-flow', () => ({
    useLeaveAuthFlow: () => mockLeave,
}));
jest.mock('@/shared/config/feature-flags/get-feature-source', () => ({
    getFeatureSource: () => mockSource,
}));

const SUCCESS = jsonFixture('user/auth-sign-in-email/success');
const INVALID = jsonFixture('user/auth-sign-in-email/error-invalid-credentials', 401);
const TOTP_STEP_SECONDS = 30;

let client: QueryClient | undefined;

async function signIn(email: string) {
    ({ queryClient: client } = await renderWithProviders(<SignInForm />));
    await fireEvent.changeText(screen.getByLabelText('Email'), email);
    await fireEvent.changeText(screen.getByLabelText('Password'), 'pass-1234');
    await fireEvent.press(screen.getByText('Sign In'));
}

async function openCodeScreen() {
    await renderWithProviders(
        <SignInCodeGate>{pending => <SignInCodeForm pending={pending} />}</SignInCodeGate>,
    );
}

async function typeCode(code: string) {
    await fireEvent.changeText(screen.getByLabelText('6-digit code'), code);
    await fireEvent.press(screen.getByText('Verify'));
}

describe('sign-in code challenge', () => {
    afterEach(() => {
        client?.clear();
        clearPendingSignIn();
    });

    beforeEach(() => {
        mockSource = 'mock';
        mockPush.mockClear();
        mockLeave.mockClear();
        mockBack.mockClear();
    });

    it('sends no sign-in request until a correct code is entered', async () => {
        const api = mockApi().on('POST', '/auth/sign-in/email', SUCCESS);
        await signIn('qa+2fa@example.com');

        await waitFor(() => expect(mockPush).toHaveBeenCalledWith(routes.signInCode));
        expect(api.calls).toHaveLength(0);

        await openCodeScreen();
        await typeCode('000000');

        expect(await screen.findByRole('alert')).toBeTruthy();
        expect(api.calls).toHaveLength(0);

        await fireEvent.changeText(screen.getByLabelText('6-digit code'), '1');
        await typeCode('123456');

        await waitFor(() => expect(mockLeave).toHaveBeenCalledWith('/'));
        expect(api.callsTo('POST', '/auth/sign-in/email')).toHaveLength(1);
    });

    it('accepts a real authenticator code for the saved setup key', async () => {
        const email = 'totp+2fa@example.com';
        const key = decodeSetupKey((await startEnrollment(email)).setupKey);
        const codeAt = (steps: number) =>
            totpCode(key, Math.floor(Date.now() / 1000) + steps * TOTP_STEP_SECONDS);
        expect(await verifyCode('user-totp', codeAt(0))).toBe(true);

        const api = mockApi().on('POST', '/auth/sign-in/email', SUCCESS);
        await signIn(email);
        await waitFor(() => expect(mockPush).toHaveBeenCalledWith(routes.signInCode));

        await openCodeScreen();
        await typeCode(codeAt(3));

        expect(await screen.findByRole('alert')).toBeTruthy();
        expect(api.calls).toHaveLength(0);

        await fireEvent.changeText(screen.getByLabelText('6-digit code'), '1');
        await typeCode(codeAt(0));

        await waitFor(() => expect(mockLeave).toHaveBeenCalledWith('/'));
        expect(api.callsTo('POST', '/auth/sign-in/email')).toHaveLength(1);
    });

    it('opens the code screen once on a double tap', async () => {
        const hook = await renderHookWithProviders(() => useSignInMutation());
        client = hook.queryClient;
        const variables = { data: { identifier: 'twice+2fa@example.com', password: 'pass-1234' } };

        await act(async () => {
            hook.result.current.mutate(variables);
            hook.result.current.mutate(variables);
        });

        await waitFor(() => expect(mockPush).toHaveBeenCalledWith(routes.signInCode));
        expect(mockPush).toHaveBeenCalledTimes(1);
    });

    it('trusts the device only after the password is accepted', async () => {
        const email = 'wrong-password+2fa@example.com';
        const api = mockApi().on('POST', '/auth/sign-in/email', INVALID);
        await signIn(email);
        await waitFor(() => expect(mockPush).toHaveBeenCalledWith(routes.signInCode));

        await openCodeScreen();
        await typeCode('123456');

        await waitFor(() => expect(mockBack).toHaveBeenCalled());
        expect(api.callsTo('POST', '/auth/sign-in/email')).toHaveLength(1);
        expect(await isTrustedDevice(email)).toBe(false);
    });

    it('signs in directly with an email without the tag', async () => {
        const api = mockApi().on('POST', '/auth/sign-in/email', SUCCESS);
        await signIn('ace@example.com');

        await waitFor(() => expect(api.calls).toHaveLength(1));
        expect(mockPush).not.toHaveBeenCalled();
    });

    it('never shows the challenge while the flag is off', async () => {
        mockSource = 'off';
        const api = mockApi().on('POST', '/auth/sign-in/email', SUCCESS);
        await signIn('off+2fa@example.com');

        await waitFor(() => expect(api.calls).toHaveLength(1));
        expect(mockPush).not.toHaveBeenCalled();
    });
});
