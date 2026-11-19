import { SignUpPage } from '@/views/auth/sign-up';
import { AuthScreen } from '@/views/auth-shell';

import { RedirectIfSignedIn } from '@/entities/user';

export default function SignUpRoute() {
    return (
        <RedirectIfSignedIn>
            <AuthScreen>
                <SignUpPage />
            </AuthScreen>
        </RedirectIfSignedIn>
    );
}
