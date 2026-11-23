import { env } from '@/shared/config/env';
import { authClient } from '@/shared/lib/session/auth-client';
import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';

/**
 * Emails `email` a link to `/reset-password`. A Google-only user gets their
 * first password this way: the reset adds the password sign-in method to the
 * account. The reset itself finishes on the variant's website.
 */
export async function requestPasswordReset(email: string): Promise<void> {
    const { error } = await authClient.requestPasswordReset({
        email,
        redirectTo: `${env.EXPO_PUBLIC_WEB_ORIGIN}/reset-password`,
    });

    if (error) {
        throw new Error(
            getAuthErrorMessage(
                error,
                'Failed to send reset link. Please try again.',
            ),
        );
    }
}
