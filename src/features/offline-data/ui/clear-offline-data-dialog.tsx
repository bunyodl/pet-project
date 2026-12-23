import { AlertDialog, AlertDialogContent } from '@/shared/ui/alert-dialog';
import { AlertDialogAction, AlertDialogCancel } from '@/shared/ui/alert-dialog-buttons';
import {
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/shared/ui/alert-dialog-sections';
import type { FocusTarget } from '@/shared/ui/overlay-layer';

interface ClearOfflineDataDialogProps {
    sizeLabel: string;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void;
    returnFocusRef?: FocusTarget;
}

export function ClearOfflineDataDialog({
    sizeLabel,
    open,
    onOpenChange,
    onConfirm,
    returnFocusRef,
}: ClearOfflineDataDialogProps) {
    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent destructive returnFocusRef={returnFocusRef}>
                <AlertDialogHeader>
                    <AlertDialogTitle>{`Clear ${sizeLabel}?`}</AlertDialogTitle>
                    <AlertDialogDescription>
                        Saved pages are removed from this phone. Your account, picks and saved
                        events stay safe online.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onPress={onConfirm}>Clear</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
