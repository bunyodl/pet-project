import { VerifyEmailPage } from '@/views/auth/verify-email';
import { AuthBackHeader } from '@/views/auth-shell';

export default function VerifyEmailRoute() {
    return <VerifyEmailPage header={<AuthBackHeader />} />;
}
