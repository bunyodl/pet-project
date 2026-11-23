import { env } from '@/shared/config/env';
import { readAuthResponse } from '@/shared/lib/session/auth-response';
import type { AuthResult, CallOptions } from '@/shared/lib/session/auth-types';
import { readSessionCookieChange } from '@/shared/lib/session/session-cookie';
import {
    endSession,
    getSessionCookie,
    getSessionEpoch,
    setSessionCookie,
} from '@/shared/lib/session/session-store';
import { sessionFetch } from '@/shared/lib/session/transport';

const AUTH_URL = `${new URL(env.EXPO_PUBLIC_API_URL).origin}/api/v1/auth`;

interface AuthRequestOptions {
    method?: 'GET' | 'POST';
    body?: unknown;
    headers?: Record<string, string>;
}

/**
 * One call to an /auth route (bare JSON, no envelope), the only code that
 * sends or stores the session cookie. A network failure rejects.
 */
export async function authRequest<T>(
    path: string,
    options: AuthRequestOptions = {},
): Promise<AuthResult<T>> {
    const method = options.method ?? 'GET';
    const headers = new Headers(options.headers);
    const epoch = getSessionEpoch();

    const cookie = await getSessionCookie();
    if (cookie) headers.set('Cookie', cookie);
    if (method === 'POST') {
        headers.set('Content-Type', 'application/json');
        // The API trusts writes only from its websites' origin.
        headers.set('Origin', env.EXPO_PUBLIC_WEB_ORIGIN);
    }

    const response = await sessionFetch(`${AUTH_URL}${path}`, {
        method,
        headers,
        body:
            method === 'POST' ? JSON.stringify(options.body ?? {}) : undefined,
        // The platform cookie jar stays out; the cookie is ours to send.
        credentials: 'omit',
    });

    // A response from before a sign-out must not bring the session back.
    const change = readSessionCookieChange(response.headers);
    if (change.kind === 'set')
        await setSessionCookie(change.cookie, { sinceEpoch: epoch });
    if (change.kind === 'cleared') await endSession();

    const { json, error } = await readAuthResponse(response);
    if (error) return { data: null, error };
    return { data: json as T, error: null };
}

export function authPost<T>(
    path: string,
    body: unknown,
    options?: CallOptions,
) {
    return authRequest<T>(path, {
        method: 'POST',
        body,
        headers: options?.headers,
    });
}
