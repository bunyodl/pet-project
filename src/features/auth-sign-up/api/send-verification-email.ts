import { authPost } from '@/shared/lib/session/auth-request';
import { VERIFY_EMAIL_CALLBACK_URL } from '@/shared/lib/session/verify-email-callback';

export async function sendVerificationEmail(email: string) {
    return await authPost<{ status: boolean }>('/send-verification-email', {
        email,
        callbackURL: VERIFY_EMAIL_CALLBACK_URL,
    });
}
