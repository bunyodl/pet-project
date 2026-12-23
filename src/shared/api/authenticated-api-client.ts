// React Native has no cookie jar: the session cookie is added by hand.
import { apiClient } from '@/shared/api/api-client';
import { reportError } from '@/shared/lib/error-reporter';
import { authClient } from '@/shared/lib/session/auth-client';
import { endSession, getSessionCookie } from '@/shared/lib/session/session-store';
import { sessionFetch } from '@/shared/lib/session/transport';
import type { DefaultParams, RequestConfig } from '@/shared/types/api-request.type';

const SESSION_ENDED_MESSAGE = 'Your session ended. Sign in again to keep going.';
const REQUEST_FAILED_MESSAGE = "That didn't go through. Try again in a moment.";

export function isUnauthorizedError(error: unknown): boolean {
    return Boolean(error && typeof error === 'object' && 'status' in error && error.status === 401);
}

async function getSessionState(): Promise<'live' | 'none' | 'unknown'> {
    try {
        const { data, error } = await authClient.getSession();
        if (error) {
            return 'unknown';
        }
        return data ? 'live' : 'none';
    } catch {
        return 'unknown';
    }
}

export async function authenticatedApiClient<T, P = DefaultParams>(
    endpoint: string,
    config: RequestConfig<P> = {},
) {
    try {
        const headers = new Headers(config.headers);
        const cookie = await getSessionCookie();
        if (cookie) {
            headers.set('Cookie', cookie);
        }

        return await apiClient<T, P>(endpoint, {
            ...config,
            headers,
            credentials: 'omit',
            fetchImpl: sessionFetch,
            reportUnauthorized: false,
        });
    } catch (error) {
        return await rethrowForSession(error, endpoint, config.method ?? 'GET');
    }
}

async function rethrowForSession(error: unknown, endpoint: string, method: string): Promise<never> {
    const isUnauthorized = isUnauthorizedError(error);
    if (!isUnauthorized && !(error instanceof TypeError)) {
        throw error;
    }

    const sessionState = await getSessionState();

    if (isUnauthorized && sessionState === 'live') {
        const errorData = error instanceof Error && 'data' in error ? error.data : undefined;
        reportError(error, { endpoint, status: 401, method, errorData });
        throw new Error(REQUEST_FAILED_MESSAGE, { cause: error });
    }

    const isSessionEnded = isUnauthorized || sessionState === 'none';
    if (!isSessionEnded) {
        throw error;
    }

    await endSession();
    throw Object.assign(new Error(SESSION_ENDED_MESSAGE), { status: 401 });
}
