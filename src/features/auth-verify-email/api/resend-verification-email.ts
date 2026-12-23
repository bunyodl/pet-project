import * as Linking from 'expo-linking';

import { routes } from '@/shared/config/routes';
import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';
import { authPost } from '@/shared/lib/session/auth-request';

const SEND_FAILED_MESSAGE = "We couldn't send the link right now. Try again in a moment.";

export async function resendVerificationEmail(email: string): Promise<void> {
    const result = await authPost<{ status?: boolean }>('/send-verification-email', {
        email,
        callbackURL: Linking.createURL(routes.verifyEmail),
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
