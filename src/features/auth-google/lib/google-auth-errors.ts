import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';
import type { AuthResult } from '@/shared/lib/session/auth-types';

export type GoogleFlow = 'signIn' | 'connect' | 'disconnect';

const GOOGLE_ERROR_MESSAGES: Record<string, string> = {
    BANNED_USER: 'This account has been suspended.',
    account_not_linked:
        "Google didn't confirm that email address. Sign in another way.",
    account_already_linked_to_different_user:
        'That Google account is already connected to another Greyball account.',
    FAILED_TO_UNLINK_LAST_ACCOUNT:
        'This is your only way to sign in. Set a password in Password Settings first.',
    SESSION_NOT_FRESH:
        'For your security, sign out and sign in again, then disconnect Google.',
};

const FALLBACK_MESSAGES: Record<GoogleFlow, string> = {
    signIn: "We couldn't sign you in with Google. Please try again.",
    connect: "We couldn't connect Google. Please try again.",
    disconnect: "We couldn't disconnect Google. Please try again.",
};

export function getGoogleFallbackMessage(flow: GoogleFlow): string {
    return FALLBACK_MESSAGES[flow];
}

export async function runGoogleAuthCall<T>(
    flow: GoogleFlow,
    call: () => Promise<AuthResult<T>>,
): Promise<T> {
    let result: AuthResult<T>;
    try {
        result = await call();
    } catch {
        throw new Error(FALLBACK_MESSAGES[flow]);
    }

    const { error } = result;
    if (error) {
        const known = error.code
            ? GOOGLE_ERROR_MESSAGES[error.code]
            : undefined;
        throw new Error(
            known ?? getAuthErrorMessage(error, FALLBACK_MESSAGES[flow]),
        );
    }
    return result.data;
}
