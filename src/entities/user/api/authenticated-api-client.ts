/*
 * Port of the web's src/entities/user/api/authenticated-api-client.ts. The
 * browser sent the session cookie by itself; here the cookie is added by hand
 * and the platform jar stays out. Where the web clears the cached current
 * user and the Sentry user, this only calls `endSession()`: the
 * `SessionProvider` (GM-011b) listens and clears private data (RULINGS R70).
 */

import { isUnauthorizedError } from '@/entities/user/api/is-unauthorized-error';

import apiClient, {
    type DefaultParams,
    type RequestConfig,
} from '@/shared/api/api-client';
import { reportError } from '@/shared/lib/error-reporter';
import { authClient } from '@/shared/lib/session/auth-client';
import {
    endSession,
    getSessionCookie,
} from '@/shared/lib/session/session-store';
import { sessionFetch } from '@/shared/lib/session/transport';

const SESSION_ENDED_MESSAGE = 'Your session has ended. Please sign in again.';
const REQUEST_FAILED_MESSAGE = 'Something went wrong. Please try again.';

/** What get-session says right now; `unknown` when the check itself fails. */
async function getSessionState(): Promise<'live' | 'none' | 'unknown'> {
    try {
        const { data, error } = await authClient.getSession();
        if (error) return 'unknown';
        return data ? 'live' : 'none';
    } catch {
        return 'unknown';
    }
}

/**
 * Call to a signed-in API route, with the session cookie.
 *
 * An expired session can surface as a network `TypeError` instead of a 401,
 * as on the web: both end as a 401 error and an ended session.
 *
 * A 401 while get-session still returns a user means the API and the session
 * disagree. It is reported and the user stays signed in, since signing in
 * again would not fix it; the caller gets a plain error, not a 401.
 */
export async function authenticatedApiClient<T, P = DefaultParams>(
    endpoint: string,
    config: RequestConfig<P> = {},
) {
    try {
        const headers = new Headers(config.headers);
        const cookie = await getSessionCookie();
        if (cookie) headers.set('Cookie', cookie);

        return await apiClient<T, P>(endpoint, {
            ...config,
            headers,
            credentials: 'omit',
            fetchImpl: sessionFetch,
            reportUnauthorized: false,
        });
    } catch (error) {
        const isUnauthorized = isUnauthorizedError(error);
        if (!isUnauthorized && !(error instanceof TypeError)) throw error;

        const sessionState = await getSessionState();

        if (isUnauthorized && sessionState === 'live') {
            const errorData =
                error instanceof Error && 'data' in error
                    ? error.data
                    : undefined;
            reportError(error, {
                endpoint,
                status: 401,
                method: config.method ?? 'GET',
                errorData,
            });
            throw new Error(REQUEST_FAILED_MESSAGE, { cause: error });
        }

        const isSessionEnded = isUnauthorized || sessionState === 'none';
        if (!isSessionEnded) throw error;

        await endSession();
        throw Object.assign(new Error(SESSION_ENDED_MESSAGE), { status: 401 });
    }
}
