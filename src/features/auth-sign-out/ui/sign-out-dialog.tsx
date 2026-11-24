import { LogOut } from 'lucide-react-native';

import { AlertDialog, AlertDialogContent } from '@/shared/ui/alert-dialog';
import {
    AlertDialogAction,
    AlertDialogCancel,
} from '@/shared/ui/alert-dialog-buttons';
import {
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogIcon,
    AlertDialogTitle,
} from '@/shared/ui/alert-dialog-sections';

type SignOutDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void;
};

export function SignOutDialog({
    open,
    onOpenChange,
    onConfirm,
}: SignOutDialogProps) {
    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent variant="designed">
                <AlertDialogHeader>
                    <AlertDialogIcon as={LogOut} />
                    <AlertDialogTitle>Sign Out?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Your follows and saved events stay in your account. You
                        can keep browsing as a guest.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogAction onPress={onConfirm}>
                        Sign Out
                    </AlertDialogAction>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
