import { AlertDialog, AlertDialogContent } from '@/shared/ui/alert-dialog';
import { AlertDialogAction, AlertDialogCancel } from '@/shared/ui/alert-dialog-buttons';
import {
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/shared/ui/alert-dialog-sections';
import type { FocusTarget } from '@/shared/ui/overlay-layer';

interface DiscardDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onDiscard: () => void;
    returnFocusRef?: FocusTarget;
}

export function DiscardDialog({
    open,
    onOpenChange,
    onDiscard,
    returnFocusRef,
}: DiscardDialogProps) {
    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent returnFocusRef={returnFocusRef}>
                <AlertDialogHeader>
                    <AlertDialogTitle>Discard Your Changes?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Your edits aren’t saved. Your profile stays as it was.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Keep Editing</AlertDialogCancel>
                    <AlertDialogAction onPress={onDiscard}>Discard</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
