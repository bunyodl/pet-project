import { AuthScreen } from '@/views/auth-shell';
import { PlaceholderView } from '@/views/placeholder';

export default function SignInRoute() {
    return (
        <AuthScreen>
            <PlaceholderView title="Sign in" />
        </AuthScreen>
    );
}
