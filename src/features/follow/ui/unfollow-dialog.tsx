import UserMinus from 'lucide-react-native/icons/user-minus';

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

interface UnfollowDialogProps {
    name: string;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void;
    returnFocusRef?: FocusTarget;
}

export function UnfollowDialog({
    name,
    open,
    onOpenChange,
    onConfirm,
    returnFocusRef,
}: UnfollowDialogProps) {
    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent
                variant="designed"
                dismissable={false}
                returnFocusRef={returnFocusRef}
            >
                <AlertDialogHeader>
                    <AlertDialogIcon as={UserMinus} />
                    <AlertDialogTitle>{`Unfollow ${name}?`}</AlertDialogTitle>
                    <AlertDialogDescription>
                        {`You'll stop getting fight announcements and results for ${name}.`}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogAction onPress={onConfirm}>Unfollow</AlertDialogAction>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
