import { SignInPage } from '@/views/auth/sign-in';
import { AuthBackHeader } from '@/views/auth-shell';

export default function SignInRoute() {
    return <SignInPage header={<AuthBackHeader />} />;
}
