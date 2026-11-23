import type { AuthClientError } from '@/shared/lib/session/auth-types';

const CAPTCHA_ERROR_CODES = [
    'MISSING_RESPONSE',
    'VERIFICATION_FAILED',
    'UNKNOWN_ERROR',
];

export function getAuthErrorMessage(
    error: AuthClientError,
    fallback: string,
): string {
    if (error.status === 429) {
        return 'Too many attempts. Please wait a moment and try again.';
    }
    if (error.code && CAPTCHA_ERROR_CODES.includes(error.code)) {
        return "We couldn't verify you're human. Please try again.";
    }
    return error.message || fallback;
}
