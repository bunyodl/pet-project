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

type ConfirmLockDialogProps = {
    open: boolean;
    pickLine: string;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void;
};

export function ConfirmLockDialog({
    open,
    pickLine,
    onOpenChange,
    onConfirm,
}: ConfirmLockDialogProps) {
    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent variant="designed">
                <AlertDialogHeader>
                    <AlertDialogTitle>Lock in this pick?</AlertDialogTitle>
                    <AlertDialogDescription>
                        {`${pickLine}. You can change it until picks lock.`}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogAction onPress={onConfirm}>
                        Lock In
                    </AlertDialogAction>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
