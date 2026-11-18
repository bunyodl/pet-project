import { GoogleSignInButton } from '@/features/auth-google';
import { SignInForm } from '@/features/auth-sign-in';

export function SignInPage() {
    return <SignInForm socialSignIn={<GoogleSignInButton />} />;
}
