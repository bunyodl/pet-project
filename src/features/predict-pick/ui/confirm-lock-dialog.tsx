import { AlertDialog, AlertDialogContent } from '@/shared/ui/alert-dialog';
import { AlertDialogAction, AlertDialogCancel } from '@/shared/ui/alert-dialog-buttons';
import {
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/shared/ui/alert-dialog-sections';
import type { FocusTarget } from '@/shared/ui/overlay-layer';

interface ConfirmLockDialogProps {
    open: boolean;
    pickLine: string;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void;
    returnFocusRef?: FocusTarget;
}

export function ConfirmLockDialog({
    open,
    pickLine,
    onOpenChange,
    onConfirm,
    returnFocusRef,
}: ConfirmLockDialogProps) {
    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent variant="designed" returnFocusRef={returnFocusRef}>
                <AlertDialogHeader>
                    <AlertDialogTitle>Lock In This Pick?</AlertDialogTitle>
                    <AlertDialogDescription>
                        {`${pickLine}. You can change it until picks lock.`}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogAction onPress={onConfirm}>Lock In</AlertDialogAction>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
