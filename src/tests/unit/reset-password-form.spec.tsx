import { fireEvent, screen, waitFor } from '@testing-library/react-native';

import { ResetPasswordPage } from '@/views/auth/reset-password';

import { mockApi } from '@/tests/mocks/mock-api';
import { renderWithProviders } from '@/tests/mocks/render-with-providers';

const PATH = '/auth/reset-password';
const STRONG_PASSWORD = 'Knockout2026!';

const mockReplace = jest.fn();
const mockSetParams = jest.fn();
let mockParams: Record<string, string | undefined> = {};

jest.mock('expo-router', () => ({
    useRouter: () => ({ replace: mockReplace, setParams: mockSetParams }),
    useLocalSearchParams: () => mockParams,
}));

async function fillAndSave() {
    await fireEvent.changeText(
        screen.getByLabelText('New password'),
        STRONG_PASSWORD,
    );
    await fireEvent.changeText(
        screen.getByLabelText('Confirm new password'),
        STRONG_PASSWORD,
    );
    await fireEvent.press(screen.getByText('Save New Password'));
}

beforeEach(() => {
    mockReplace.mockClear();
    mockSetParams.mockClear();
    mockParams = { token: 'link-token' };
});

describe('ResetPasswordPage', () => {
    it('sends only the token and the new password, then shows success', async () => {
        const api = mockApi().on('POST', PATH, {
            status: 200,
            json: { status: true },
        });
        await renderWithProviders(<ResetPasswordPage />);

        await fillAndSave();

        await waitFor(() => expect(mockReplace).toHaveBeenCalled());
        expect(api.callsTo('POST', PATH)[0]?.body).toEqual({
            newPassword: STRONG_PASSWORD,
            token: 'link-token',
        });
    });

    it('drops the token from the route when the link is rejected', async () => {
        mockApi().on('POST', PATH, {
            status: 400,
            json: { code: 'INVALID_TOKEN', message: 'Invalid token' },
        });
        await renderWithProviders(<ResetPasswordPage />);

        await fillAndSave();

        await waitFor(() =>
            expect(mockSetParams).toHaveBeenCalledWith({ token: undefined }),
        );
        expect(mockReplace).not.toHaveBeenCalled();
    });

    it('keeps the form and the token on a server error', async () => {
        mockApi().on('POST', PATH, { status: 500, json: {} });
        await renderWithProviders(<ResetPasswordPage />);

        await fillAndSave();

        expect(
            await screen.findByText(
                "We couldn't update your password right now. Try again in a moment.",
            ),
        ).toBeTruthy();
        expect(mockSetParams).not.toHaveBeenCalled();
    });

    it.each([
        ['has no token', {}],
        ['carries an error from the backend', { error: 'INVALID_TOKEN' }],
    ])('shows the expired state when the link %s', async (_name, params) => {
        mockParams = params;
        await renderWithProviders(<ResetPasswordPage />);

        expect(screen.getByText('This Link Has Expired')).toBeTruthy();
    });
});
