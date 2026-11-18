import { AuthScreen } from '@/views/auth-shell';
import { PlaceholderView } from '@/views/placeholder';

export default function ForgotPasswordRoute() {
    return (
        <AuthScreen>
            <PlaceholderView title="Forgot password" />
        </AuthScreen>
    );
}
