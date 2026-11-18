import { PortalHost } from '@rn-primitives/portal';
import { onlineManager } from '@tanstack/react-query';
import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import { type ComponentRef, createRef, type ReactNode } from 'react';
import { View } from 'react-native';
import { toast } from 'sonner-native';

import { SignOutButton } from '@/features/auth-sign-out';

import { OFFLINE_ACTION_MESSAGE } from '@/shared/lib/offline/require-online';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu';

import { mockApi } from '@/tests/mocks/mock-api';
import { renderWithProviders } from '@/tests/mocks/render-with-providers';

jest.mock('sonner-native', () => ({ toast: { error: jest.fn() } }));

const toastError = jest.mocked(toast.error);
const TITLE = 'Are you sure you want to logout?';

// The app's OverlayProvider also mounts the Toaster, which the toast mock
// above leaves without parts.
function Overlays({ children }: { children: ReactNode }) {
    return (
        <>
            {children}
            <PortalHost />
        </>
    );
}

const renderButton = () =>
    renderWithProviders(<SignOutButton variant="mobile" />, {
        wrapper: Overlays,
    });

async function openDialog() {
    await fireEvent.press(screen.getByRole('button', { name: 'Sign out' }));
    expect(await screen.findByText(TITLE)).toBeOnTheScreen();
}

// The dialog's own button comes after the trigger in the tree.
const confirmButton = () =>
    screen.getAllByRole('button', { name: /^Sign out|Signing out/ }).at(-1);

describe('SignOutButton', () => {
    beforeEach(() => toastError.mockClear());

    it('asks first, and cancelling sends nothing', async () => {
        const api = mockApi();
        await renderButton();

        await openDialog();
        expect(
            screen.getByText(
                'You will be signed out of your account. You can sign in again at any time.',
            ),
        ).toBeOnTheScreen();
        expect(
            screen.getByRole('button', { name: 'Cancel' }),
        ).toBeOnTheScreen();
        expect(api.calls).toHaveLength(0);

        await fireEvent.press(screen.getByRole('button', { name: 'Cancel' }));

        await waitFor(() =>
            expect(screen.queryByText(TITLE)).not.toBeOnTheScreen(),
        );
        expect(api.calls).toHaveLength(0);
    });

    it('signs out once when confirmed', async () => {
        const api = mockApi().on('POST', '/auth/sign-out', {
            json: { success: true },
        });
        await renderButton();

        await openDialog();
        const confirm = confirmButton();
        expect(confirm).toBeDefined();
        if (confirm) await fireEvent.press(confirm);

        await waitFor(() =>
            expect(api.callsTo('POST', '/auth/sign-out')).toHaveLength(1),
        );
        await waitFor(() =>
            expect(screen.queryByText(TITLE)).not.toBeOnTheScreen(),
        );
        expect(toastError).not.toHaveBeenCalled();
    });

    it('refuses offline: no request, offline message', async () => {
        const api = mockApi();
        onlineManager.setOnline(false);
        await renderButton();

        await openDialog();
        const confirm = confirmButton();
        if (confirm) await fireEvent.press(confirm);

        await waitFor(() =>
            expect(toastError).toHaveBeenCalledWith(OFFLINE_ACTION_MESSAGE),
        );
        expect(api.calls).toHaveLength(0);
    });

    it('shows the error when the request fails', async () => {
        mockApi().on('POST', '/auth/sign-out', {
            status: 500,
            json: { message: 'Server exploded' },
        });
        await renderButton();

        await openDialog();
        const confirm = confirmButton();
        if (confirm) await fireEvent.press(confirm);

        await waitFor(() =>
            expect(toastError).toHaveBeenCalledWith('Server exploded'),
        );
    });

    it('in a menu is a menu item that opens the dialog, menu stays', async () => {
        const probe = createRef<ComponentRef<typeof View>>();
        await renderWithProviders(
            <>
                <View ref={probe} />
                <DropdownMenu>
                    <DropdownMenuTrigger aria-label="Open menu" />
                    <DropdownMenuContent>
                        <SignOutButton variant="dropdown" />
                    </DropdownMenuContent>
                </DropdownMenu>
            </>,
            { wrapper: Overlays },
        );
        jest.spyOn(
            Object.getPrototypeOf(probe.current),
            'measure',
        ).mockImplementation((...args: unknown[]) =>
            (args[0] as (...values: number[]) => void)(0, 0, 100, 40, 10, 100),
        );

        await fireEvent.press(screen.getByLabelText('Open menu'));
        await fireEvent.press(await screen.findByRole('menuitem'));

        expect(await screen.findByText(TITLE)).toBeOnTheScreen();
        expect(screen.getByRole('menuitem')).toBeOnTheScreen();
    });
});
