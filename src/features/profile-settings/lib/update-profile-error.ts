import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';
import type { AuthClientError } from '@/shared/lib/session/auth-types';

export const UPDATE_PROFILE_FAILED_MESSAGE =
    'Failed to update profile. Please try again.';
export const USERNAME_TAKEN_MESSAGE = 'That username is taken.';

export type UpdateProfileErrorField = 'username';

export class UpdateProfileError extends Error {
    constructor(
        message: string,
        readonly field?: UpdateProfileErrorField,
    ) {
        super(message);
    }
}

export function toUpdateProfileError(
    error: AuthClientError,
): UpdateProfileError {
    const code = error.code ?? '';

    if (code.startsWith('USERNAME_IS_ALREADY_TAKEN')) {
        return new UpdateProfileError(USERNAME_TAKEN_MESSAGE, 'username');
    }
    const message = getAuthErrorMessage(error, UPDATE_PROFILE_FAILED_MESSAGE);
    return new UpdateProfileError(
        message,
        code.includes('USERNAME') ? 'username' : undefined,
    );
}
