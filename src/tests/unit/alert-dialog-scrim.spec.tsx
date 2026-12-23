import { PortalHost } from '@rn-primitives/portal';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';

import { AlertDialog, AlertDialogContent } from '@/shared/ui/alert-dialog';
import { AlertDialogTitle } from '@/shared/ui/alert-dialog-sections';

function renderOpenDialog(dismissable?: boolean) {
    return render(
        <>
            <AlertDialog defaultOpen>
                <AlertDialogContent variant="designed" dismissable={dismissable}>
                    <AlertDialogTitle>Lock In This Pick?</AlertDialogTitle>
                </AlertDialogContent>
            </AlertDialog>
            <PortalHost />
        </>,
    );
}

function scrimOf(title: string) {
    let element = screen.getByText(title).parent;
    while (element && element.props.role !== 'alertdialog') {
        element = element.parent;
    }
    return element?.parent as never;
}

const pressScrim = () => fireEvent.press(scrimOf('Lock In This Pick?'));

describe('AlertDialogContent scrim', () => {
    it('closes a non-destructive dialog on a scrim tap', async () => {
        await renderOpenDialog();
        await pressScrim();

        await waitFor(() => expect(screen.queryByText('Lock In This Pick?')).not.toBeOnTheScreen());
    });

    it('stays open when the dialog is not dismissable, whatever its button colour', async () => {
        await renderOpenDialog(false);
        await pressScrim();

        expect(screen.getByText('Lock In This Pick?')).toBeOnTheScreen();
    });
});
