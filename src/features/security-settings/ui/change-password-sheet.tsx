import { ChangePasswordForm } from '@/features/security-settings/ui/change-password-form';
import { SetPasswordPrompt } from '@/features/security-settings/ui/set-password-prompt';

import { useSignInMethods } from '@/entities/user';

import { useHardwareBack } from '@/shared/hooks/use-hardware-back';
import { BottomSheet } from '@/shared/ui/bottom-sheet';
import type { FocusTarget } from '@/shared/ui/overlay-layer';

interface ChangePasswordSheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    returnFocusRef?: FocusTarget;
}

export function ChangePasswordSheet({
    open,
    onOpenChange,
    returnFocusRef,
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
            returnFocusRef={returnFocusRef}
        >
            {(signInMethods?.hasPassword ?? true) ? (
                <ChangePasswordForm onDone={close} />
            ) : (
                <SetPasswordPrompt />
            )}
        </BottomSheet>
    );
}
