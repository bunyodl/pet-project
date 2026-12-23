import { env } from '@/shared/config/env';
import { NEUTRAL_USER_AGENT, USER_AGENT_HEADER } from '@/shared/config/user-agent';
import { reportError } from '@/shared/lib/error-reporter';
import type { ApiError, DefaultParams, RequestConfig } from '@/shared/types/api-request.type';
import type { APIErrorResponse } from '@/shared/types/api-response';

const JSON_BODY_METHODS = ['POST', 'PUT', 'PATCH'];
const WRITE_METHODS = ['POST', 'PUT', 'PATCH', 'DELETE'];

interface FailedRequest {
    response: Response;
    endpoint: string;
    method?: string;
    reportUnauthorized: boolean;
}

export function isApiError(error: unknown): error is ApiError {
    return error instanceof Error && 'status' in error && typeof error.status === 'number';
}

/** Resolves to the parsed JSON body; rejects with an `ApiError` on a non-2xx answer. */
export async function apiClient<T, P = DefaultParams>(
    endpoint: string,
    config: RequestConfig<P> = {},
): Promise<T | APIErrorResponse> {
    const { params, reportUnauthorized = true, fetchImpl, ...fetchConfig } = config;

    if (!env.EXPO_PUBLIC_API_URL) {
        throw new Error('EXPO_PUBLIC_API_URL environment variable is not configured');
    }

    const method = fetchConfig.method?.toUpperCase();
    const isWrite = method !== undefined && WRITE_METHODS.includes(method);

    if (isWrite && !env.EXPO_PUBLIC_WEB_ORIGIN) {
        throw new Error('EXPO_PUBLIC_WEB_ORIGIN environment variable is not configured');
    }

    const url = buildUrl(env.EXPO_PUBLIC_API_URL, endpoint, params);
    const headers = buildHeaders(fetchConfig, method);

    const doFetch = fetchImpl ?? globalThis.fetch;
    const response = await doFetch(url.toString(), {
        ...fetchConfig,
        // Omit unless asked: the platform default sends the native cookie jar.
        credentials: fetchConfig.credentials ?? 'omit',
        headers,
    });

    if (!response.ok) {
        return throwResponseError({ response, endpoint, method, reportUnauthorized });
    }

    return response.json() as Promise<T>;
}

function buildUrl(baseUrl: string, endpoint: string, params: unknown): URL {
    const normalizedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
    const normalizedEndpoint = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint;
    const url = new URL(`${normalizedBase}/${normalizedEndpoint}`);

    if (params) {
        for (const [key, value] of Object.entries(params)) {
            appendSearchParam(url, key, value);
        }
    }

    return url;
}

function buildHeaders(init: RequestInit, method: string | undefined): Headers {
    const headers = new Headers();

    const sendsFormData = init.body instanceof FormData;
    if (method !== undefined && JSON_BODY_METHODS.includes(method) && !sendsFormData) {
        headers.set('Content-Type', 'application/json');
    }

    if (method !== undefined && WRITE_METHODS.includes(method)) {
        headers.set('Origin', env.EXPO_PUBLIC_WEB_ORIGIN);
    }

    if (init.headers) {
        new Headers(init.headers).forEach((value, key) => {
            headers.set(key, value);
        });
    }

    headers.set(USER_AGENT_HEADER, NEUTRAL_USER_AGENT);

    return headers;
}

async function throwResponseError({
    response,
    endpoint,
    method = 'GET',
    reportUnauthorized,
}: FailedRequest): Promise<never> {
    const isExpectedError =
        response.status === 404 ||
        response.status === 422 ||
        (response.status === 401 && !reportUnauthorized);

    let errorData: APIErrorResponse;
    try {
        errorData = (await response.json()) as APIErrorResponse;
    } catch {
        const error: ApiError = Object.assign(
            new Error(`HTTP error! status: ${String(response.status)}`),
            { status: response.status },
        );

        if (!isExpectedError) {
            reportError(error, { endpoint, status: response.status, method });
        }

        throw error;
    }

    const error: ApiError = Object.assign(
        new Error((errorData.data?.message ?? errorData.message) || 'API Error'),
        { status: response.status, data: errorData },
    );

    if (!isExpectedError) {
        reportError(error, { endpoint, status: response.status, errorData, method });
    }

    throw error;
}

function appendSearchParam(url: URL, key: string, value: unknown): void {
    if (value == null) {
        return;
    }

    if (Array.isArray(value)) {
        for (const item of value) {
            appendSearchParam(url, key, item);
        }
        return;
    }

    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
        url.searchParams.append(key, String(value));
    }
}
