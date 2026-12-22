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

type ClearOfflineDataDialogProps = {
    sizeLabel: string;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void;
};

export function ClearOfflineDataDialog({
    sizeLabel,
    open,
    onOpenChange,
    onConfirm,
}: ClearOfflineDataDialogProps) {
    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent destructive>
                <AlertDialogHeader>
                    <AlertDialogTitle>{`Clear ${sizeLabel}?`}</AlertDialogTitle>
                    <AlertDialogDescription>
                        Saved pages are removed from this phone. Your account,
                        picks and saved events stay safe online.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onPress={onConfirm}>
                        Clear
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
