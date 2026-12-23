import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';
import type { AuthClientError } from '@/shared/lib/session/auth-types';

export const SIGN_UP_FAILED_MESSAGE = "Couldn't create your account. Try again.";
export const EMAIL_TAKEN_MESSAGE = 'That email is already in use. Sign in instead.';

const EMAIL_TAKEN_CODES = ['USER_ALREADY_EXISTS', 'USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL'];
const EMAIL_CODES = ['INVALID_EMAIL'];
const PASSWORD_CODES = ['PASSWORD_TOO_SHORT', 'PASSWORD_TOO_LONG', 'INVALID_PASSWORD'];

const CODE_MESSAGES: Record<string, string> = {
    INVALID_EMAIL: "That email doesn't look right",
    PASSWORD_TOO_SHORT: 'That password is too short. Try a longer one.',
    PASSWORD_TOO_LONG: 'That password is too long. Try a shorter one.',
    INVALID_PASSWORD: "That password won't work. Try another one.",
};

export type SignUpErrorField = 'email' | 'password';

export class SignUpError extends Error {
    constructor(
        message: string,
        readonly field?: SignUpErrorField,
        readonly emailTaken = false,
    ) {
        super(message);
    }
}

export function toSignUpError(error: AuthClientError): SignUpError {
    const code = error.code ?? '';

    if (EMAIL_TAKEN_CODES.includes(code)) {
        return new SignUpError(EMAIL_TAKEN_MESSAGE, 'email', true);
    }
    if (error.status >= 500) {
        return new SignUpError(SIGN_UP_FAILED_MESSAGE);
    }

    const message = CODE_MESSAGES[code] ?? getAuthErrorMessage(error, SIGN_UP_FAILED_MESSAGE);
    if (EMAIL_CODES.includes(code)) {
        return new SignUpError(message, 'email');
    }
    if (PASSWORD_CODES.includes(code)) {
        return new SignUpError(message, 'password');
    }
    return new SignUpError(message);
}
