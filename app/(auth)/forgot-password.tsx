import { ForgotPasswordPage } from '@/views/auth/forgot-password';
import { AuthScreen } from '@/views/auth-shell';

import { RedirectIfSignedIn } from '@/entities/user';

export default function ForgotPasswordRoute() {
    return (
        <RedirectIfSignedIn>
            <AuthScreen>
                <ForgotPasswordPage />
            </AuthScreen>
        </RedirectIfSignedIn>
    );
}
