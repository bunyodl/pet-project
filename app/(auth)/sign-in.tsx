import { SignInPage } from '@/views/auth/sign-in';
import { AuthScreen } from '@/views/auth-shell';

import { RedirectIfSignedIn } from '@/entities/user';

export default function SignInRoute() {
    return (
        <RedirectIfSignedIn>
            <AuthScreen>
                <SignInPage />
            </AuthScreen>
        </RedirectIfSignedIn>
    );
}
