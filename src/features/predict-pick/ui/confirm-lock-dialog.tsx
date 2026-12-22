import { View } from 'react-native';

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogTitle,
} from '@/shared/ui/alert-dialog';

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
            <AlertDialogContent className="gap-3.5 p-5">
                <AlertDialogTitle className="text-section font-semibold">
                    Lock in this pick?
                </AlertDialogTitle>
                <AlertDialogDescription className="text-body leading-[1.55]">
                    {`${pickLine}. You can change it until picks lock.`}
                </AlertDialogDescription>
                <View className="flex-row gap-2">
                    <AlertDialogCancel
                        shape="default"
                        className="h-12 flex-1 rounded-lg"
                        textClassName="text-body font-medium"
                    >
                        Cancel
                    </AlertDialogCancel>
                    <AlertDialogAction
                        variant="ink"
                        shape="default"
                        size="xl"
                        className="flex-1"
                        onPress={onConfirm}
                    >
                        Lock In
                    </AlertDialogAction>
                </View>
            </AlertDialogContent>
        </AlertDialog>
    );
}
