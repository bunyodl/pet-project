import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';
import { authPost } from '@/shared/lib/session/auth-request';
import type { AuthClientError } from '@/shared/lib/session/auth-types';

const SAVE_FAILED_MESSAGE = "We couldn't update your password right now. Try again in a moment.";
const PASSWORD_ERROR_CODE = /^PASSWORD_/;

export class ResetLinkRejectedError extends Error {}

function isPasswordRejection({ code }: AuthClientError): boolean {
    return code !== undefined && PASSWORD_ERROR_CODE.test(code);
}

function failureMessage(error: AuthClientError): string | null {
    if (error.status >= 500) {
        return SAVE_FAILED_MESSAGE;
    }
    if (error.status === 429 || isPasswordRejection(error)) {
        return getAuthErrorMessage(error, SAVE_FAILED_MESSAGE);
    }
    return null;
}

export async function resetPassword(input: { newPassword: string; token: string }): Promise<void> {
    const result = await authPost<{ status: boolean }>('/reset-password', input).catch(() => null);
    if (result === null) {
        throw new Error(SAVE_FAILED_MESSAGE);
    }
    if (!result.error) {
        return;
    }

    const message = failureMessage(result.error);
    if (message === null) {
        throw new ResetLinkRejectedError('Link rejected');
    }
    throw new Error(message);
}
