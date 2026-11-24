import { PortalHost } from '@rn-primitives/portal';
import { onlineManager } from '@tanstack/react-query';
import { act, fireEvent, screen, waitFor } from '@testing-library/react-native';
import type { ReactNode } from 'react';
import { toast } from 'sonner-native';

import { ProfileSettingsForm } from '@/features/profile-settings';

import { enabledFeatures } from '@/shared/config/feature-flags/enabled-features';
import { SESSION_COOKIE_NAME } from '@/shared/lib/session/session-cookie';
import {
    endSession,
    setSessionCookie,
} from '@/shared/lib/session/session-store';

import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import { renderWithProviders } from '@/tests/mocks/render-with-providers';

const mockBack = jest.fn();

jest.mock('expo-router', () => ({
    Link: ({ children }: { children: ReactNode }) => children,
    useRouter: () => ({
        back: mockBack,
        canGoBack: () => true,
        replace: jest.fn(),
    }),
}));
jest.mock('sonner-native', () => ({
    toast: { error: jest.fn(), custom: jest.fn(), dismiss: jest.fn() },
}));
jest.mock('expo-image-picker', () => ({ launchImageLibraryAsync: jest.fn() }));
jest.mock('expo-image-manipulator', () => ({
    ImageManipulator: { manipulate: jest.fn() },
    SaveFormat: { PNG: 'png' },
}));

function Overlays({ children }: { children: ReactNode }) {
    return (
        <>
            {children}
            <PortalHost />
        </>
    );
}

// The signed-in recording: name `Ace Fan`, username `ace_fan`.
async function renderForm() {
    await setSessionCookie(`${SESSION_COOKIE_NAME}=fake-token.fake-signature`);
    const api = mockApi()
        .on(
            'GET',
            '/auth/get-session',
            jsonFixture('user/auth-get-session/signed-in'),
        )
        .on(
            'POST',
            '/auth/is-username-available',
            jsonFixture('user/auth-is-username-available/constructed-taken'),
        )
        // No recording of update-user yet.
        .on('POST', '/auth/update-user', { json: { status: true } });
    await renderWithProviders(<ProfileSettingsForm />, { wrapper: Overlays });
    await screen.findByDisplayValue('Ace Fan');
    return api;
}

const saveButton = () => screen.getByRole('button', { name: 'Save' });

beforeEach(async () => {
    jest.clearAllMocks();
    jest.replaceProperty(enabledFeatures, 'profileCityBio', false);
    await endSession();
});

afterEach(() => {
    jest.restoreAllMocks();
    onlineManager.setOnline(true);
});

describe('ProfileSettingsForm', () => {
    it('sends only the changed fields and goes back', async () => {
        const api = await renderForm();
        expect(saveButton()).toBeDisabled();

        await fireEvent.changeText(
            screen.getByLabelText('Display name'),
            'Ace Fan Jr',
        );
        await waitFor(() => expect(saveButton()).toBeEnabled());
        await fireEvent.press(saveButton());

        await waitFor(() => expect(mockBack).toHaveBeenCalled());
        expect(api.callsTo('POST', '/auth/update-user')[0]?.body).toEqual({
            name: 'Ace Fan Jr',
        });
        expect(api.callsTo('POST', '/file-management/files')).toHaveLength(0);
        expect(toast.custom).toHaveBeenCalled();
    });

    it('blocks Save when the username turns out taken', async () => {
        const api = await renderForm();
        await fireEvent.changeText(
            screen.getByLabelText('Username'),
            'taken_one',
        );
        await waitFor(() => expect(saveButton()).toBeEnabled());

        await fireEvent.press(saveButton());

        expect(await screen.findByText('That username is taken.')).toBeTruthy();
        await waitFor(() => expect(saveButton()).toBeDisabled());
        expect(api.callsTo('POST', '/auth/update-user')).toHaveLength(0);
    });

    it('asks before discarding only when the form is dirty', async () => {
        await renderForm();

        await fireEvent.press(screen.getByRole('button', { name: 'Cancel' }));
        expect(mockBack).toHaveBeenCalledTimes(1);
        expect(screen.queryByText('Discard changes?')).toBeNull();

        await fireEvent.changeText(screen.getByLabelText('Display name'), 'X');
        await fireEvent.press(screen.getByRole('button', { name: 'Cancel' }));
        expect(await screen.findByText('Discard changes?')).toBeTruthy();
        expect(mockBack).toHaveBeenCalledTimes(1);

        await fireEvent.press(screen.getByRole('button', { name: 'Discard' }));
        expect(mockBack).toHaveBeenCalledTimes(2);
    });

    it('sends nothing offline and says it needs a connection', async () => {
        const api = await renderForm();
        await fireEvent.changeText(screen.getByLabelText('Display name'), 'X');
        await waitFor(() => expect(saveButton()).toBeEnabled());
        await act(async () => onlineManager.setOnline(false));
        await waitFor(() => expect(saveButton()).toBeDisabled());

        await fireEvent.press(saveButton());

        await waitFor(() => expect(toast.custom).toHaveBeenCalled());
        expect(api.callsTo('POST', '/auth/update-user')).toHaveLength(0);
    });
});
