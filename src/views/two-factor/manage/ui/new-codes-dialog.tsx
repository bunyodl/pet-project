import { AlertDialog, AlertDialogContent } from '@/shared/ui/alert-dialog';
import { AlertDialogAction, AlertDialogCancel } from '@/shared/ui/alert-dialog-buttons';
import {
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/shared/ui/alert-dialog-sections';
import type { FocusTarget } from '@/shared/ui/overlay-layer';

interface NewCodesDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void;
    returnFocusRef?: FocusTarget;
}

export function NewCodesDialog({
    open,
    onOpenChange,
    onConfirm,
    returnFocusRef,
}: NewCodesDialogProps) {
    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent returnFocusRef={returnFocusRef}>
                <AlertDialogHeader>
                    <AlertDialogTitle>Get New Backup Codes?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Your old codes stop working as soon as you get new ones. Two-factor stays
                        on.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onPress={onConfirm}>Get New Codes</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
