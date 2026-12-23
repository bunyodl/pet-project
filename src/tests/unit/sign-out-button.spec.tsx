import { PortalHost } from '@rn-primitives/portal';
import { onlineManager } from '@tanstack/react-query';
import { act, fireEvent, screen, waitFor } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { SignOutButton } from '@/features/auth-sign-out';

import { routes } from '@/shared/config/routes';
import { showToast } from '@/shared/ui/show-toast';

import { mockApi } from '@/tests/mocks/mock-api';
import { renderWithProviders } from '@/tests/mocks/render-with-providers';

const mockReplace = jest.fn();

jest.mock('expo-router', () => ({
    useRouter: () => ({ replace: mockReplace }),
}));
jest.mock('@/shared/ui/show-toast', () => ({ showToast: jest.fn() }));

const toastShown = jest.mocked(showToast);
const TITLE = 'Sign Out?';

// The app's OverlayProvider also mounts the Toaster; the dialog needs only the
// portal host.
function Overlays({ children }: { children: ReactNode }) {
    return (
        <>
            {children}
            <PortalHost />
        </>
    );
}

const renderButton = () => renderWithProviders(<SignOutButton />, { wrapper: Overlays });

async function openDialog() {
    await fireEvent.press(screen.getByRole('button', { name: 'Sign Out' }));
    expect(await screen.findByText(TITLE)).toBeOnTheScreen();
}

function scrimOf(title: string) {
    let element = screen.getByText(title).parent;
    while (element && element.props.role !== 'alertdialog') {
        element = element.parent;
    }
    return element?.parent as never;
}

// The dialog's own button comes after the page button in the tree.
const confirmButton = () => screen.getAllByRole('button', { name: 'Sign Out' }).at(-1);

describe('SignOutButton', () => {
    beforeEach(() => {
        toastShown.mockClear();
        mockReplace.mockClear();
    });

    it('asks first, and cancelling sends nothing', async () => {
        const api = mockApi();
        await renderButton();

        await openDialog();
        expect(
            screen.getByText(
                'Your follows and saved events stay in your account. You can keep browsing as a guest.',
            ),
        ).toBeOnTheScreen();
        expect(api.calls).toHaveLength(0);

        await fireEvent.press(screen.getByRole('button', { name: 'Cancel' }));

        await waitFor(() => expect(screen.queryByText(TITLE)).not.toBeOnTheScreen());
        expect(api.calls).toHaveLength(0);
    });

    it('a scrim tap leaves the dialog open', async () => {
        await renderButton();

        await openDialog();
        await fireEvent.press(scrimOf(TITLE));

        expect(screen.getByText(TITLE)).toBeOnTheScreen();
    });

    it('signs out once when confirmed and lands on the profile', async () => {
        const api = mockApi().on('POST', '/auth/sign-out', {
            json: { success: true },
        });
        await renderButton();

        await openDialog();
        const confirm = confirmButton();
        expect(confirm).toBeDefined();
        if (confirm) {
            await fireEvent.press(confirm);
        }

        await waitFor(() => expect(api.callsTo('POST', '/auth/sign-out')).toHaveLength(1));
        await waitFor(() => expect(mockReplace).toHaveBeenCalledWith(routes.me));
        expect(toastShown).not.toHaveBeenCalled();
    });

    it('offline: no dialog, no request, the needs-connection toast', async () => {
        const api = mockApi();
        await act(() => onlineManager.setOnline(false));
        await renderButton();

        await fireEvent.press(screen.getByRole('button', { name: 'Sign Out' }));

        expect(toastShown).toHaveBeenCalledTimes(1);
        expect(screen.queryByText(TITLE)).not.toBeOnTheScreen();
        expect(api.calls).toHaveLength(0);
    });

    it('shows the error and stays on the page when the request fails', async () => {
        mockApi().on('POST', '/auth/sign-out', {
            status: 500,
            json: { message: 'Server exploded' },
        });
        await renderButton();

        await openDialog();
        const confirm = confirmButton();
        if (confirm) {
            await fireEvent.press(confirm);
        }

        await waitFor(() =>
            expect(toastShown).toHaveBeenCalledWith({ message: 'Server exploded', tone: 'loss' }),
        );
        expect(mockReplace).not.toHaveBeenCalled();
    });
});
