import { env } from '@/shared/config/env';
import { authClient } from '@/shared/lib/session/auth-client';
import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';

const SEND_FAILED_MESSAGE = "We couldn't send the link right now. Try again in a moment.";

function isRetryableFailure(status: number): boolean {
    return status === 429 || status >= 500;
}

export async function requestPasswordReset(email: string): Promise<void> {
    const result = await authClient
        .requestPasswordReset({
            email,
            redirectTo: `${env.EXPO_PUBLIC_WEB_ORIGIN}/reset-password`,
        })
        .catch(() => null);

    if (result === null) {
        throw new Error(SEND_FAILED_MESSAGE);
    }
    const { error } = result;
    if (error && isRetryableFailure(error.status)) {
        throw new Error(
            error.status === 429
                ? getAuthErrorMessage(error, SEND_FAILED_MESSAGE)
                : SEND_FAILED_MESSAGE,
        );
    }
}
