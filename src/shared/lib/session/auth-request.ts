import { env } from '@/shared/config/env';
import { NEUTRAL_USER_AGENT, USER_AGENT_HEADER } from '@/shared/config/user-agent';
import { reportError } from '@/shared/lib/error-reporter';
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

export type AuthSession =
    | { kind: 'stored'; keepCookie?: () => boolean }
    | { kind: 'detached'; cookie: string | null };

const STORED: AuthSession = { kind: 'stored' };

interface AuthRequestOptions {
    method?: 'GET' | 'POST';
    body?: unknown;
    headers?: Record<string, string>;
    session?: AuthSession;
}

async function buildHeaders(method: 'GET' | 'POST', options: AuthRequestOptions): Promise<Headers> {
    const headers = new Headers(options.headers);
    headers.set(USER_AGENT_HEADER, NEUTRAL_USER_AGENT);
    const session = options.session ?? STORED;
    const cookie = session.kind === 'stored' ? await getSessionCookie() : session.cookie;
    if (cookie) {
        headers.set('Cookie', cookie);
    }
    if (method === 'POST') {
        headers.set('Content-Type', 'application/json');
        headers.set('Origin', env.EXPO_PUBLIC_WEB_ORIGIN);
    }
    return headers;
}

async function signOutDetached(cookie: string): Promise<void> {
    await authRequest('/sign-out', {
        method: 'POST',
        session: { kind: 'detached', cookie },
    }).catch(reportError);
}

async function storeUnlessAbandoned(cookie: string, epoch: number, keepCookie: () => boolean) {
    if (!keepCookie()) {
        await signOutDetached(cookie);
        return;
    }
    await setSessionCookie(cookie, { sinceEpoch: epoch });
    if (keepCookie()) {
        return;
    }
    try {
        await signOutDetached(cookie);
    } finally {
        if ((await getSessionCookie()) === cookie) {
            await endSession();
        }
    }
}

async function applySessionChange(response: Response, epoch: number, session: AuthSession) {
    const change = readSessionCookieChange(response.headers);
    if (session.kind === 'detached') {
        if (change.kind === 'set') {
            await signOutDetached(change.cookie);
        }
        return;
    }
    if (change.kind === 'set') {
        await storeUnlessAbandoned(change.cookie, epoch, session.keepCookie ?? (() => true));
    }
    if (change.kind === 'cleared') {
        await endSession();
    }
}

export async function authRequest<T>(
    path: string,
    options: AuthRequestOptions = {},
): Promise<AuthResult<T>> {
    const method = options.method ?? 'GET';
    const epoch = getSessionEpoch();
    const response = await sessionFetch(`${AUTH_URL}${path}`, {
        method,
        headers: await buildHeaders(method, options),
        body: method === 'POST' ? JSON.stringify(options.body ?? {}) : undefined,
        // The platform cookie jar stays out; the session cookie is sent by hand.
        credentials: 'omit',
    });

    const { json, error } = await readAuthResponse(response);
    await applySessionChange(response, epoch, options.session ?? STORED);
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

export function authPost<T>(path: string, body: unknown, options?: CallOptions) {
    return authRequest<T>(path, {
        method: 'POST',
        body,
        headers: options?.headers,
        session: { kind: 'stored', keepCookie: options?.keepCookie },
    });
}
