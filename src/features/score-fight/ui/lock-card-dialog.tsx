import { AlertDialog, AlertDialogContent } from '@/shared/ui/alert-dialog';
import {
    AlertDialogAction,
    AlertDialogCancel,
} from '@/shared/ui/alert-dialog-buttons';
import {
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/shared/ui/alert-dialog-sections';

type LockCardDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void;
};

export function LockCardDialog({
    open,
    onOpenChange,
    onConfirm,
}: LockCardDialogProps) {
    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent variant="designed">
                <AlertDialogHeader>
                    <AlertDialogTitle>Lock this card?</AlertDialogTitle>
                    <AlertDialogDescription>
                        {"A card scored after the fight can't be changed."}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogAction onPress={onConfirm}>
                        Lock Card
                    </AlertDialogAction>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
