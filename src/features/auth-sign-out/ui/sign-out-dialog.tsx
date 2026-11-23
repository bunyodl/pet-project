import { View } from 'react-native';

import { SignOutDialogHeader } from '@/features/auth-sign-out/ui/sign-out-dialog-header';

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
} from '@/shared/ui/alert-dialog';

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
            <AlertDialogContent className="gap-3.5 p-6">
                <SignOutDialogHeader />
                <View className="mt-1.5 gap-2">
                    <AlertDialogAction
                        variant="ink"
                        size="default"
                        className="w-full flex-none"
                        onPress={onConfirm}
                    >
                        Sign Out
                    </AlertDialogAction>
                    <AlertDialogCancel
                        shape="default"
                        className="w-full flex-none rounded-lg"
                        textClassName="text-body font-medium"
                    >
                        Cancel
                    </AlertDialogCancel>
                </View>
            </AlertDialogContent>
        </AlertDialog>
    );
}
