import { UserMinus } from 'lucide-react-native';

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

type UnfollowDialogProps = {
    name: string;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void;
};

export function UnfollowDialog({
    name,
    open,
    onOpenChange,
    onConfirm,
}: UnfollowDialogProps) {
    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent variant="designed">
                <AlertDialogHeader>
                    <AlertDialogIcon as={UserMinus} />
                    <AlertDialogTitle>{`Unfollow ${name}?`}</AlertDialogTitle>
                    <AlertDialogDescription>
                        {`You'll stop getting fight announcements and results for ${name}.`}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogAction onPress={onConfirm}>
                        Unfollow
                    </AlertDialogAction>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
