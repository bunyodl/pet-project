import { ForgotPasswordPage } from '@/views/auth/forgot-password';
import { AuthScreen } from '@/views/auth-shell';

export default function ForgotPasswordRoute() {
    return (
        <AuthScreen>
            <ForgotPasswordPage />
        </AuthScreen>
    );
}
