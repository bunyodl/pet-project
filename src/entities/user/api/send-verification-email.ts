import { env } from '@/shared/config/env';
import { authPost } from '@/shared/lib/session/auth-request';

const VERIFY_EMAIL_CALLBACK_URL = `${env.EXPO_PUBLIC_WEB_ORIGIN}/`;

export function sendVerificationEmail(email: string) {
    return authPost<{ status?: boolean }>('/send-verification-email', {
        email,
        callbackURL: VERIFY_EMAIL_CALLBACK_URL,
    });
}
