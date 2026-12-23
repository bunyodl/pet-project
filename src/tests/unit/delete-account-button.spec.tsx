import { PortalHost } from '@rn-primitives/portal';
import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { DeleteAccountButton } from '@/features/delete-account';

import { routes } from '@/shared/config/routes';

import { mockApi } from '@/tests/mocks/mock-api';
import { renderWithProviders } from '@/tests/mocks/render-with-providers';

const mockReplace = jest.fn();

jest.mock('expo-router', () => ({
    useRouter: () => ({ replace: mockReplace }),
}));
jest.mock('sonner-native', () => ({
    toast: { error: jest.fn(), custom: jest.fn(), dismiss: jest.fn() },
}));

function Overlays({ children }: { children: ReactNode }) {
    return (
        <>
            {children}
            <PortalHost />
        </>
    );
}

const confirmButton = () => screen.getAllByRole('button', { name: 'Delete Account' }).at(-1);

function scrimOf(title: string) {
    let element = screen.getByText(title).parent;
    while (element && element.props.role !== 'alertdialog') {
        element = element.parent;
    }
    return element?.parent as never;
}

async function openDialog(onDeleted?: () => void) {
    await renderWithProviders(<DeleteAccountButton onDeleted={onDeleted} />, { wrapper: Overlays });
    await fireEvent.press(screen.getByRole('button', { name: 'Delete Account' }));
    await screen.findByText('Delete Your Account?');
}

describe('DeleteAccountButton', () => {
    beforeEach(() => mockReplace.mockClear());

    it('stays disabled until DELETE is typed, then sends one request', async () => {
        const api = mockApi().on('POST', '/auth/delete-user', {
            json: { success: true, message: 'User deleted' },
        });
        const onDeleted = jest.fn();
        await openDialog(onDeleted);
        const field = screen.getByLabelText('Type DELETE to confirm');

        await fireEvent.changeText(field, 'delete');
        expect(confirmButton()).toBeDisabled();
        await fireEvent.press(confirmButton() as never);
        expect(api.calls).toHaveLength(0);

        await fireEvent.changeText(field, 'DELETE');
        expect(confirmButton()).toBeEnabled();
        await fireEvent.press(confirmButton() as never);
        await fireEvent.press(confirmButton() as never);

        await waitFor(() => expect(mockReplace).toHaveBeenCalledWith(routes.intro1));
        expect(api.callsTo('POST', '/auth/delete-user')).toHaveLength(1);
        expect(onDeleted).toHaveBeenCalledTimes(1);
    });

    it('a scrim tap leaves the dialog open', async () => {
        await openDialog();
        await fireEvent.press(scrimOf('Delete Your Account?'));

        expect(screen.getByText('Delete Your Account?')).toBeOnTheScreen();
    });

    it('shows the unavailable notice when the API has no deletion yet', async () => {
        mockApi().on('POST', '/auth/delete-user', {
            status: 404,
            json: { message: 'Not found' },
        });
        await openDialog();

        await fireEvent.changeText(screen.getByLabelText('Type DELETE to confirm'), 'DELETE');
        await fireEvent.press(confirmButton() as never);

        expect(await screen.findByText(/isn't available in the app yet/)).toBeOnTheScreen();
        expect(mockReplace).not.toHaveBeenCalled();
    });
});
