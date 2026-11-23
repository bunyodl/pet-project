import type { AuthResult } from '@/shared/lib/session/auth-types';

// The JSON `token` is not what the API accepts (only the cookie is), so it
// never leaves the session module.
export function withoutToken<T extends { token?: unknown }>(
    result: AuthResult<T>,
): AuthResult<Omit<T, 'token'>> {
    if (result.error) return result;
    const { token: _token, ...data } = result.data;
    return { data, error: null };
}
