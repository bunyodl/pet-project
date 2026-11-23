import { reportError } from '@/shared/lib/error-reporter';
import type { APIErrorResponse } from '@/shared/types/api-response';

// Written as `process.env.EXPO_PUBLIC_*`: Expo inlines only that exact form.
const BASE_URL = process.env.EXPO_PUBLIC_API_URL;
const WEB_ORIGIN = process.env.EXPO_PUBLIC_WEB_ORIGIN;

const JSON_BODY_METHODS = ['POST', 'PUT', 'PATCH'];
const WRITE_METHODS = ['POST', 'PUT', 'PATCH', 'DELETE'];

type ParamValue = string | number | boolean | null | undefined;
export type DefaultParams = Record<string, ParamValue | ParamValue[]>;

export interface RequestConfig<P = DefaultParams> extends RequestInit {
    params?: P;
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

/** Resolves to the parsed JSON body; rejects with an `ApiError` on a non-2xx answer. */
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

    const sendsFormData = fetchConfig.body instanceof FormData;
    if (
        method !== undefined &&
        JSON_BODY_METHODS.includes(method) &&
        !sendsFormData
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
        // Omit unless asked: the platform default sends the native cookie jar.
        credentials: fetchConfig.credentials ?? 'omit',
        headers,
    });

    if (!response.ok) {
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
