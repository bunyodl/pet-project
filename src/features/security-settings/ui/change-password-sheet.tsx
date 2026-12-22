import { ChangePasswordForm } from '@/features/security-settings/ui/change-password-form';
import { SetPasswordPrompt } from '@/features/security-settings/ui/set-password-prompt';

import { useSignInMethods } from '@/entities/user';

import { useHardwareBack } from '@/shared/hooks/use-hardware-back';
import { BottomSheet } from '@/shared/ui/bottom-sheet';

type ChangePasswordSheetProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

export function ChangePasswordSheet({
    open,
    onOpenChange,
}: ChangePasswordSheetProps) {
    const { data: signInMethods } = useSignInMethods();
    const close = () => onOpenChange(false);
    useHardwareBack(open, close);

    return (
        <BottomSheet
            open={open}
            onOpenChange={onOpenChange}
            title="Change Password"
            showClose
        >
            {(signInMethods?.hasPassword ?? true) ? (
                <ChangePasswordForm onDone={close} />
            ) : (
                <SetPasswordPrompt />
            )}
        </BottomSheet>
    );
}
