import { GoogleSignInButton } from '@/features/auth-google';
import { SignUpForm } from '@/features/auth-sign-up';

export function SignUpPage() {
    return <SignUpForm socialSignIn={<GoogleSignInButton />} />;
}
