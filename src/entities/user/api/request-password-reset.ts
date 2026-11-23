import { env } from '@/shared/config/env';
import {
    authClient,
    getAuthErrorMessage,
} from '@/shared/lib/session/auth-client';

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
