import { SignInPage } from '@/views/auth/sign-in';
import { AuthScreen } from '@/views/auth-shell';

export default function SignInRoute() {
    return (
        <AuthScreen>
            <SignInPage />
        </AuthScreen>
    );
}
