/*
 * Port of the web's src/shared/api/api-client.ts. Deliberate differences:
 * - The base URL is `process.env.EXPO_PUBLIC_API_URL` (web:
 *   NEXT_PUBLIC_API_URL), read at module load in that exact form because Expo
 *   inlines only the static form. Like the web's client it reads its env
 *   directly and does not import the env module (RULINGS R14).
 * - No `next` option (`revalidate`, `tags`): there is no Next.js data cache.
 * - `credentials: 'omit'` unless the caller passes another value: React
 *   Native has its own cookie jar, and a cookie on a write makes the API
 *   demand a trusted Origin (403). Only the session module sends cookies.
 * - Every POST / PUT / PATCH / DELETE carries
 *   `Origin: process.env.EXPO_PUBLIC_WEB_ORIGIN`, signed in or not, because
 *   the API trusts writes only from its websites' origins (a browser adds
 *   it on the web). Read at module load for the same reason as the URL.
 * - `config.fetchImpl ?? globalThis.fetch`, looked up at call time: the
 *   session module may need Expo's fetch, and tests replace the global.
 * - `reportError` from the error-reporter module replaces
 *   `Sentry.captureException`; crash reporting arrives in GM-501.
 * - A typed `ApiError` replaces the `@ts-expect-error` assignments.
 */
import { reportError } from '@/shared/lib/error-reporter';
import type { APIErrorResponse } from '@/shared/types/api-response';

const BASE_URL = process.env.EXPO_PUBLIC_API_URL;
const WEB_ORIGIN = process.env.EXPO_PUBLIC_WEB_ORIGIN;

const JSON_BODY_METHODS = ['POST', 'PUT', 'PATCH'];
const WRITE_METHODS = ['POST', 'PUT', 'PATCH', 'DELETE'];

type ParamValue = string | number | boolean | null | undefined;
export type DefaultParams = Record<string, ParamValue | ParamValue[]>;

export interface RequestConfig<P = DefaultParams> extends RequestInit {
    params?: P;
    /** `false` keeps 401s out of error reports: the caller checks them. */
    reportUnauthorized?: boolean;
    fetchImpl?: typeof fetch;
}

export interface ApiError extends Error {
    status: number;
    data?: APIErrorResponse;
}

export function isApiError(error: unknown): error is ApiError {
    return (
        error instanceof Error &&
        'status' in error &&
        typeof error.status === 'number'
    );
}

/**
 * Type-safe API client. Resolves to the parsed JSON body (the envelope as
 * the API sends it) and rejects with an `ApiError` on a non-2xx answer.
 *
 * @example
 * const response = await apiClient<APIResponse<Event>>('/events/slug', {
 *     params: { limit: 10, offset: 0 },
 * });
 */
async function apiClient<T, P = DefaultParams>(
    endpoint: string,
    config: RequestConfig<P> = {},
): Promise<T | APIErrorResponse> {
    const {
        params,
        reportUnauthorized = true,
        fetchImpl,
        ...fetchConfig
    } = config;

    if (!BASE_URL) {
        throw new Error(
            'EXPO_PUBLIC_API_URL environment variable is not configured',
        );
    }

    // fetch upper-cases standard verbs itself, so `post` still goes out as
    // POST; compare the same way or such a write would lose its Origin.
    const method = fetchConfig.method?.toUpperCase();
    const isWrite = method !== undefined && WRITE_METHODS.includes(method);

    if (isWrite && !WEB_ORIGIN) {
        throw new Error(
            'EXPO_PUBLIC_WEB_ORIGIN environment variable is not configured',
        );
    }

    const normalizedBase = BASE_URL.endsWith('/')
        ? BASE_URL.slice(0, -1)
        : BASE_URL;
    const normalizedEndpoint = endpoint.startsWith('/')
        ? endpoint.slice(1)
        : endpoint;
    const url = new URL(`${normalizedBase}/${normalizedEndpoint}`);

    if (params) {
        for (const [key, value] of Object.entries(params)) {
            appendSearchParam(url, key, value);
        }
    }

    const headers = new Headers();

    // FormData sets its own Content-Type with the multipart boundary.
    if (
        method !== undefined &&
        JSON_BODY_METHODS.includes(method) &&
        !(fetchConfig.body instanceof FormData)
    ) {
        headers.set('Content-Type', 'application/json');
    }

    if (isWrite && WEB_ORIGIN) {
        headers.set('Origin', WEB_ORIGIN);
    }

    if (fetchConfig.headers) {
        new Headers(fetchConfig.headers).forEach((value, key) => {
            headers.set(key, value);
        });
    }

    const doFetch = fetchImpl ?? globalThis.fetch;
    const response = await doFetch(url.toString(), {
        ...fetchConfig,
        // An explicit `undefined` from a caller must not bring back the
        // platform default, which sends the native cookie jar.
        credentials: fetchConfig.credentials ?? 'omit',
        headers,
    });

    if (!response.ok) {
        // 404/422 mean "resource doesn't exist" and screens resolve them to
        // a not-found state, so they stay out of error reports.
        const isExpectedError =
            response.status === 404 ||
            response.status === 422 ||
            (response.status === 401 && !reportUnauthorized);
        const reportedMethod = method ?? 'GET';

        let errorData: APIErrorResponse;
        try {
            errorData = (await response.json()) as APIErrorResponse;
        } catch {
            const error: ApiError = Object.assign(
                new Error(`HTTP error! status: ${String(response.status)}`),
                { status: response.status },
            );

            if (!isExpectedError) {
                reportError(error, {
                    endpoint,
                    status: response.status,
                    method: reportedMethod,
                });
            }

            throw error;
        }

        const error: ApiError = Object.assign(
            new Error(
                (errorData.data?.message ?? errorData.message) || 'API Error',
            ),
            { status: response.status, data: errorData },
        );

        if (!isExpectedError) {
            reportError(error, {
                endpoint,
                status: response.status,
                errorData,
                method: reportedMethod,
            });
        }

        throw error;
    }

    return response.json() as Promise<T>;
}

export default apiClient;

function appendSearchParam(url: URL, key: string, value: unknown): void {
    if (value == null) return;

    if (Array.isArray(value)) {
        for (const item of value) {
            appendSearchParam(url, key, item);
        }
        return;
    }

    if (
        typeof value === 'string' ||
        typeof value === 'number' ||
        typeof value === 'boolean'
    ) {
        url.searchParams.append(key, String(value));
    }
}
