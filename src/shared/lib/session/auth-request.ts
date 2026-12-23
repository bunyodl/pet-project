import { env } from '@/shared/config/env';
import { NEUTRAL_USER_AGENT, USER_AGENT_HEADER } from '@/shared/config/user-agent';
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

export async function authRequest<T>(
    path: string,
    options: AuthRequestOptions = {},
): Promise<AuthResult<T>> {
    const method = options.method ?? 'GET';
    const headers = new Headers(options.headers);
    headers.set(USER_AGENT_HEADER, NEUTRAL_USER_AGENT);
    const epoch = getSessionEpoch();

    const cookie = await getSessionCookie();
    if (cookie) {
        headers.set('Cookie', cookie);
    }
    if (method === 'POST') {
        headers.set('Content-Type', 'application/json');
        headers.set('Origin', env.EXPO_PUBLIC_WEB_ORIGIN);
    }

    const response = await sessionFetch(`${AUTH_URL}${path}`, {
        method,
        headers,
        body: method === 'POST' ? JSON.stringify(options.body ?? {}) : undefined,
        // The platform cookie jar stays out; the session cookie is sent by hand.
        credentials: 'omit',
    });

    const change = readSessionCookieChange(response.headers);
    if (change.kind === 'set') {
        await setSessionCookie(change.cookie, { sinceEpoch: epoch });
    }
    if (change.kind === 'cleared') {
        await endSession();
    }

    const { json, error } = await readAuthResponse(response);
    if (error) {
        return { data: null, error };
    }
    return { data: json as T, error: null };
}

interface AuthScreen {
    left: boolean;
}

let authScreen: AuthScreen = { left: false };

export function watchAuthScreen(): () => void {
    const screen: AuthScreen = { left: false };
    authScreen = screen;
    return () => {
        screen.left = true;
        if (authScreen === screen) {
            authScreen = { left: false };
        }
    };
}

export function currentAuthScreen(): Readonly<AuthScreen> {
    return authScreen;
}

export async function endAbandonedSession(): Promise<void> {
    try {
        await authRequest('/sign-out', { method: 'POST' });
    } finally {
        await endSession();
    }
}

export function authPost<T>(path: string, body: unknown, options?: CallOptions) {
    return authRequest<T>(path, {
        method: 'POST',
        body,
        headers: options?.headers,
    });
}
