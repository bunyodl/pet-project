import { SignUpPage } from '@/views/auth/sign-up';
import { AuthScreen } from '@/views/auth-shell';

export default function SignUpRoute() {
    return (
        <AuthScreen>
            <SignUpPage />
        </AuthScreen>
    );
}
