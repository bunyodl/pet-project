import { onlineManager } from '@tanstack/react-query';
import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import { toast } from 'sonner-native';

import { ProfileSettingsForm } from '@/features/profile-settings';

import { OFFLINE_ACTION_MESSAGE } from '@/shared/lib/offline/require-online';
import { SESSION_COOKIE_NAME } from '@/shared/lib/session/session-cookie';
import {
    endSession,
    setSessionCookie,
} from '@/shared/lib/session/session-store';

import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import { renderWithProviders } from '@/tests/mocks/render-with-providers';

jest.mock('expo-router', () => ({
    useRouter: () => ({
        back: jest.fn(),
        canGoBack: jest.fn(),
        push: jest.fn(),
    }),
}));
jest.mock('sonner-native', () => ({
    toast: { error: jest.fn(), success: jest.fn() },
}));
jest.mock('expo-image-picker', () => ({ launchImageLibraryAsync: jest.fn() }));
jest.mock('expo-image-manipulator', () => ({
    ImageManipulator: { manipulate: jest.fn() },
    SaveFormat: { PNG: 'png' },
}));

// The signed-in recording: nickname `ace_fan`, e-mail `ace@example.com`.
async function renderForm() {
    await setSessionCookie(`${SESSION_COOKIE_NAME}=fake-token.fake-signature`);
    const api = mockApi()
        .on(
            'GET',
            '/auth/get-session',
            jsonFixture('user/auth-get-session/signed-in'),
        )
        // No recording of update-user yet.
        .on('POST', '/auth/update-user', { json: { status: true } });
    await renderWithProviders(<ProfileSettingsForm />);
    await screen.findByDisplayValue('ace_fan');
    return api;
}

const saveButton = () => screen.getByRole('button', { name: 'Save' });

beforeEach(async () => {
    jest.clearAllMocks();
    await endSession();
});

afterEach(() => onlineManager.setOnline(true));

describe('ProfileSettingsForm', () => {
    it('shows the nickname and a read-only e-mail', async () => {
        await renderForm();

        expect(screen.getByDisplayValue('ace@example.com')).toBeTruthy();
        expect(screen.getByLabelText('Email').props.editable).toBe(false);
    });

    it('enables Save once the nickname changes and sends only that', async () => {
        const api = await renderForm();
        expect(saveButton()).toBeDisabled();

        await fireEvent.changeText(
            screen.getByLabelText('Nickname'),
            'new_name',
        );
        await fireEvent.press(saveButton());

        await waitFor(() =>
            expect(toast.success).toHaveBeenCalledWith('Profile updated'),
        );
        expect(api.callsTo('POST', '/auth/update-user')[0]?.body).toEqual({
            username: 'new_name',
        });
        expect(api.callsTo('POST', '/file-management/files')).toHaveLength(0);
    });

    it('shows the reason a save failed inline', async () => {
        const api = await renderForm();
        api.on('POST', '/auth/update-user', {
            status: 400,
            json: { message: 'Username is already taken' },
        });

        await fireEvent.changeText(screen.getByLabelText('Nickname'), 'taken');
        await fireEvent.press(saveButton());

        expect(
            await screen.findByText('Username is already taken'),
        ).toBeTruthy();
    });

    it('sends nothing offline and shows the offline toast', async () => {
        const api = await renderForm();
        onlineManager.setOnline(false);

        await fireEvent.changeText(
            screen.getByLabelText('Nickname'),
            'new_name',
        );
        await fireEvent.press(saveButton());

        await waitFor(() =>
            expect(toast.error).toHaveBeenCalledWith(OFFLINE_ACTION_MESSAGE),
        );
        expect(api.callsTo('POST', '/auth/update-user')).toHaveLength(0);
    });
});
