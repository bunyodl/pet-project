import { AuthScreen } from '@/views/auth-shell';
import { PlaceholderView } from '@/views/placeholder';

export default function SignUpRoute() {
    return (
        <AuthScreen>
            <PlaceholderView title="Sign up" />
        </AuthScreen>
    );
}
