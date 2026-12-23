import { AuthBackHeader } from '@/widgets/auth-back-header';

import { ForgotPasswordFlow } from '@/features/auth-forgot-password';

import { routes } from '@/shared/config/routes';
import { ScreenEnter } from '@/shared/ui/screen-enter';

export function ForgotPasswordPage() {
    return (
        <ScreenEnter>
            <AuthBackHeader label="Back to sign in" fallbackHref={routes.signIn()} />
            <ForgotPasswordFlow />
        </ScreenEnter>
    );
}
