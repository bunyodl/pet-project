import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';
import { authPost } from '@/shared/lib/session/auth-request';
import { VERIFY_EMAIL_CALLBACK_URL } from '@/shared/lib/session/verify-email-callback';

const SEND_FAILED_MESSAGE = "We couldn't send the link right now. Try again in a moment.";

export async function resendVerificationEmail(email: string): Promise<void> {
    const result = await authPost<{ status?: boolean }>('/send-verification-email', {
        email,
        callbackURL: VERIFY_EMAIL_CALLBACK_URL,
    }).catch(() => null);

    if (result === null) {
        throw new Error(SEND_FAILED_MESSAGE);
    }
    if (!result.error) {
        return;
    }
    throw new Error(
        result.error.status === 429
            ? getAuthErrorMessage(result.error, SEND_FAILED_MESSAGE)
            : SEND_FAILED_MESSAGE,
    );
}
