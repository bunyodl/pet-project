import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';
import type { AuthResult } from '@/shared/lib/session/auth-types';

export function failureMessage(
    result: AuthResult<unknown> | null,
    fallback: string,
): string | null {
    if (result === null) {
        return fallback;
    }
    return result.error ? getAuthErrorMessage(result.error, fallback) : null;
}
