import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';
import type { AuthClientError } from '@/shared/lib/session/auth-types';

export type GoogleFlow = 'signIn' | 'connect' | 'disconnect';

/** Better Auth codes of the Google flows, from a call or a return `error`. */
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

/**
 * Runs a call of a Google flow and throws an Error with readable text: a
 * known code, else the usual auth message, else (a rejected call) the flow's
 * fallback.
 */
export async function runGoogleAuthCall(
    flow: GoogleFlow,
    call: () => Promise<{ error: AuthClientError | null }>,
): Promise<void> {
    let result: { error: AuthClientError | null };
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
}

/** Text for the `error=<code>` Better Auth adds when Google sends us back. */
export function getGoogleReturnErrorMessage(
    code: string,
    flow: GoogleFlow,
): string {
    return GOOGLE_ERROR_MESSAGES[code] ?? FALLBACK_MESSAGES[flow];
}
