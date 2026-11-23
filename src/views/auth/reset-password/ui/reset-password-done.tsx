import { PasswordUpdated } from '@/features/auth-reset-password';

import { ScreenEnter } from '@/shared/ui/screen-enter';

export function ResetPasswordDonePage() {
    return (
        <ScreenEnter>
            <PasswordUpdated />
        </ScreenEnter>
    );
}
