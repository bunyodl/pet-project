import LogOut from 'lucide-react-native/icons/log-out';

import { SIGN_OUT_OTHERS_LABEL } from '@/views/settings-security/config/security-view';

import { AlertDialog, AlertDialogContent } from '@/shared/ui/alert-dialog';
import { AlertDialogAction, AlertDialogCancel } from '@/shared/ui/alert-dialog-buttons';
import {
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogIcon,
    AlertDialogTitle,
} from '@/shared/ui/alert-dialog-sections';
import type { FocusTarget } from '@/shared/ui/overlay-layer';

interface SignOutOthersDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void;
    returnFocusRef?: FocusTarget;
}

export function SignOutOthersDialog({
    open,
    onOpenChange,
    onConfirm,
    returnFocusRef,
}: SignOutOthersDialogProps) {
    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent
                variant="designed"
                dismissable={false}
                returnFocusRef={returnFocusRef}
            >
                <AlertDialogHeader>
                    <AlertDialogIcon as={LogOut} />
                    <AlertDialogTitle>Sign Out Other Devices?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Every device except this one is signed out. You stay signed in here.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogAction onPress={onConfirm}>
                        {SIGN_OUT_OTHERS_LABEL}
                    </AlertDialogAction>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
