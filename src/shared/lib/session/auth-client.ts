/*
 * Phone-side stand-in for the web's Better Auth browser client
 * (reference/web/src/shared/lib/auth-client.ts). A browser keeps the session
 * cookie by itself; here this file reads it from each response and sends it
 * by hand. Every /auth/* call goes through `authRequest` and nothing else
 * touches the cookie.
 */
import type { components } from '@/shared/api/generated/api.prod';
import { env } from '@/shared/config/env';
import { readSessionCookieChange } from '@/shared/lib/session/session-cookie';
import {
    endSession,
    getSessionCookie,
    getSessionEpoch,
    setSessionCookie,
} from '@/shared/lib/session/session-store';
import { sessionFetch } from '@/shared/lib/session/transport';

const AUTH_URL = `${new URL(env.EXPO_PUBLIC_API_URL).origin}/api/v1/auth`;

export const CAPTCHA_HEADER = 'x-captcha-response';

export interface AuthClientError {
    code?: string;
    message?: string;
    status: number;
}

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

type ApiUser = components['schemas']['User'];

// The API sends null for these when unset.
export type SessionUser = Omit<ApiUser, 'image' | 'username'> & {
    image?: string | null;
    username?: string | null;
};
export type UserDetails = SessionUser & { username: string };
export interface SessionData {
    user: SessionUser;
    session: { expiresAt: string };
}

export interface LinkedAccount {
    id: string;
    providerId: string;
    accountId?: string;
}

export type AuthResult<T> =
    | { data: T; error: null }
    | { data: null; error: AuthClientError };

interface AuthRequestOptions {
    method?: 'GET' | 'POST';
    body?: unknown;
    headers?: Record<string, string>;
}

interface CallOptions {
    headers?: Record<string, string>;
}

async function readJson(response: Response): Promise<unknown> {
    const text = await response.text();
    if (!text) return null;
    try {
        return JSON.parse(text) as unknown;
    } catch {
        return null;
    }
}

function asRecord(value: unknown): Record<string, unknown> {
    return typeof value === 'object' && value !== null
        ? (value as Record<string, unknown>)
        : {};
}

/**
 * One call to an /auth route (bare JSON, no envelope). Applies the cookie
 * change the response carries. A network failure rejects. Sign-in and
 * sign-up go through `authClient`: this returns the raw body, with `token`.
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

    const change = readSessionCookieChange(response.headers);
    if (change.kind === 'set')
        await setSessionCookie(change.cookie, { sinceEpoch: epoch });
    if (change.kind === 'cleared') await endSession();

    const json = await readJson(response);
    if (!response.ok) {
        const body = asRecord(json);
        return {
            data: null,
            error: {
                status: response.status,
                code: typeof body.code === 'string' ? body.code : undefined,
                message:
                    typeof body.message === 'string' ? body.message : undefined,
            },
        };
    }
    return { data: json as T, error: null };
}

// The JSON `token` is not what the API accepts (only the cookie is), so it
// never leaves this file.
function withoutToken<T extends { token?: unknown }>(
    result: AuthResult<T>,
): AuthResult<Omit<T, 'token'>> {
    if (result.error) return result;
    const { token: _token, ...data } = result.data;
    return { data, error: null };
}

interface SignInData {
    token?: string;
    user: SessionUser;
    redirect?: boolean;
    url?: string | null;
}

interface SignUpData {
    token?: string | null;
    user: SessionUser;
}

async function signIn(
    path: string,
    body: Record<string, string>,
    options?: CallOptions,
) {
    return withoutToken(
        await authRequest<SignInData>(path, {
            method: 'POST',
            body,
            headers: options?.headers,
        }),
    );
}

async function getSession(): Promise<AuthResult<SessionData | null>> {
    if (!(await getSessionCookie())) return { data: null, error: null };

    const result = await authRequest<{
        user: SessionUser;
        session: { expiresAt: string };
    } | null>('/get-session');
    if (result.error) return result;
    if (!result.data) {
        // The API no longer knows the cookie it was sent.
        await endSession();
        return { data: null, error: null };
    }
    // The raw session also holds its token, which stays here.
    const { user, session } = result.data;
    return {
        data: { user, session: { expiresAt: session.expiresAt } },
        error: null,
    };
}

async function signOut() {
    const result = await authRequest<{ success: boolean }>('/sign-out', {
        method: 'POST',
    });
    if (!result.error) await endSession();
    return result;
}

function post<T>(path: string, body: unknown, options?: CallOptions) {
    return authRequest<T>(path, {
        method: 'POST',
        body,
        headers: options?.headers,
    });
}

export const authClient = {
    signIn: {
        email: (
            input: { email: string; password: string },
            options?: CallOptions,
        ) => signIn('/sign-in/email', input, options),
        username: (
            input: { username: string; password: string },
            options?: CallOptions,
        ) => signIn('/sign-in/username', input, options),
    },
    signUp: {
        email: async (
            input: {
                name: string;
                username: string;
                email: string;
                password: string;
                image?: string;
            },
            options?: CallOptions,
        ) =>
            withoutToken(
                await post<SignUpData>('/sign-up/email', input, options),
            ),
    },
    signOut,
    getSession,
    requestPasswordReset: (
        input: { email: string; redirectTo: string },
        options?: CallOptions,
    ) => post<{ status: boolean }>('/request-password-reset', input, options),
    changePassword: (input: {
        currentPassword: string;
        newPassword: string;
        revokeOtherSessions?: boolean;
    }) => post<{ user: SessionUser }>('/change-password', input),
    updateUser: (input: { name?: string; username?: string; image?: string }) =>
        post<{ status: boolean }>('/update-user', input),
    isUsernameAvailable: (input: { username: string }) =>
        post<{ available: boolean }>('/is-username-available', input),
    listAccounts: () => authRequest<LinkedAccount[]>('/list-accounts'),
};
