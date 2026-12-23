import type { APIErrorResponse } from '@/shared/types/api-response';

type ApiClientModule = typeof import('@/shared/api/api-client');
type EnvModule = typeof import('@/shared/config/env');
type ErrorReporterModule = typeof import('@/shared/lib/error-reporter');

interface FakeResponse {
    ok: boolean;
    status: number;
    json: () => Promise<unknown>;
}

type FetchMock = jest.Mock<Promise<FakeResponse>, [string, RequestInit]>;

const DEV_WEB_ORIGIN = 'https://www.dev.greyball.com';
// Any base works for the URL rules; nothing is sent.
const BASE_WITH_SLASH = 'https://api.example.com/api/v1/';

// Recorded dev responses, copied verbatim from reference/api/fixtures.
// get-event-details/error-unknown-slug.json
const notFound: APIErrorResponse = {
    code: 422,
    message: 'Core exception',
    data: { name: 'CoreException', code: 1000, message: 'Event not found' },
    timestamp: 1795023268061,
};
// get-events/no-pagination.json
const validationError: APIErrorResponse = {
    code: 422,
    message: 'Core exception',
    data: {
        name: 'CoreException',
        code: 1002,
        data: {
            context: 'PaginationAdapter',
            errors: [
                {
                    property: 'limit',
                    message: [
                        'limit must be a number conforming to the specified constraints',
                        'The value has to be 0 or positive',
                    ],
                },
                {
                    property: 'offset',
                    message: [
                        'offset must be a number conforming to the specified constraints',
                        'The value has to be 0 or positive',
                    ],
                },
            ],
        },
        message: 'Invalid input data was provided.',
    },
    timestamp: 1795023265211,
};
// get-organization-events/error-no-status.json
const badRequest: APIErrorResponse = {
    code: 400,
    message: 'Bad Request',
    data: null,
    timestamp: 1795023277863,
};
// get-predictions-me-profile/error-signed-out.json
const signedOut: APIErrorResponse = {
    code: 401,
    message: 'Unauthorized error.',
    data: null,
    timestamp: 1795023281721,
};
// get-event-prediction-stats/without-votes.json
const success = {
    code: 200,
    message: 'Success.',
    data: { eventId: 59927, fights: [] },
    timestamp: 1795023279820,
};

const originalFetch = globalThis.fetch;
const originalApiUrl = process.env.EXPO_PUBLIC_API_URL;
const originalWebOrigin = process.env.EXPO_PUBLIC_WEB_ORIGIN;

function setEnv(name: string, value: string | undefined): void {
    if (value === undefined) {
        delete process.env[name];
    } else {
        process.env[name] = value;
    }
}

function jsonResponse(status: number, body: unknown): FakeResponse {
    return {
        ok: status >= 200 && status < 300,
        status,
        json: () => Promise.resolve(body),
    };
}

function htmlResponse(status: number): FakeResponse {
    return {
        ok: false,
        status,
        json: () => Promise.reject(new SyntaxError('Unexpected token <')),
    };
}

function fakeFetch(response: FakeResponse = jsonResponse(200, success)): FetchMock {
    return jest.fn<Promise<FakeResponse>, [string, RequestInit]>(() => Promise.resolve(response));
}

function mockFetch(response?: FakeResponse): FetchMock {
    const fetchMock = fakeFetch(response);
    globalThis.fetch = fetchMock as unknown as typeof fetch;
    return fetchMock;
}

function lastCall(fetchMock: FetchMock): { url: URL; init: RequestInit } {
    const call = fetchMock.mock.calls.at(-1);
    if (!call) {
        throw new Error('fetch was not called');
    }
    return { url: new URL(call[0]), init: call[1] };
}

function sentHeaders(fetchMock: FetchMock): Headers {
    return new Headers(lastCall(fetchMock).init.headers);
}

// The env is read at module load, so every test loads a fresh copy.
function loadClient() {
    jest.resetModules();
    const reporter = jest.requireActual<ErrorReporterModule>('@/shared/lib/error-reporter');
    const report = jest.fn();
    reporter.setErrorReporter(report);
    const client = jest.requireActual<ApiClientModule>('@/shared/api/api-client');
    return { apiClient: client.apiClient, isApiError: client.isApiError, report };
}

function mockMissingEnv(name: 'EXPO_PUBLIC_API_URL' | 'EXPO_PUBLIC_WEB_ORIGIN'): void {
    const { env } = jest.requireActual<EnvModule>('@/shared/config/env');
    jest.doMock('@/shared/config/env', () => ({ env: { ...env, [name]: undefined } }));
}

async function captureError(promise: Promise<unknown>): Promise<unknown> {
    try {
        await promise;
    } catch (error) {
        return error;
    }
    throw new Error('expected the request to fail');
}

beforeEach(() => {
    process.env.EXPO_PUBLIC_WEB_ORIGIN = DEV_WEB_ORIGIN;
});

afterEach(() => {
    jest.dontMock('@/shared/config/env');
    globalThis.fetch = originalFetch;
    setEnv('EXPO_PUBLIC_API_URL', originalApiUrl);
    setEnv('EXPO_PUBLIC_WEB_ORIGIN', originalWebOrigin);
});

describe('apiClient URL', () => {
    // Guards the query-string cache key: pagination must ride the query
    // string so the CDN keys each page separately.
    it('serializes pagination params into the query string', async () => {
        const fetchMock = mockFetch();
        const { apiClient } = loadClient();

        await apiClient('/events', {
            method: 'GET',
            params: { limit: 10, offset: 10 },
        });

        expect(fetchMock).toHaveBeenCalledTimes(1);
        const { url } = lastCall(fetchMock);
        expect(url.pathname.endsWith('/events')).toBe(true);
        expect(url.searchParams.get('limit')).toBe('10');
        expect(url.searchParams.get('offset')).toBe('10');
    });

    it('appends array params as repeated query keys', async () => {
        const fetchMock = mockFetch();
        const { apiClient } = loadClient();

        await apiClient('/events', {
            method: 'GET',
            params: { status: ['scheduled', 'finished'] },
        });

        expect(lastCall(fetchMock).url.searchParams.getAll('status')).toEqual([
            'scheduled',
            'finished',
        ]);
    });

    it('joins base and endpoint with exactly one slash', async () => {
        setEnv('EXPO_PUBLIC_API_URL', BASE_WITH_SLASH);
        const fetchMock = mockFetch();
        const { apiClient } = loadClient();

        await apiClient('/events');
        await apiClient('events');

        const urls = fetchMock.mock.calls.map(([url]) => url);
        expect(urls).toEqual([
            'https://api.example.com/api/v1/events',
            'https://api.example.com/api/v1/events',
        ]);
    });

    it('uses the configured base as it is when it has no slash', async () => {
        const fetchMock = mockFetch();
        const { apiClient } = loadClient();

        await apiClient('events');

        expect(lastCall(fetchMock).url.toString()).toBe(
            `${process.env.EXPO_PUBLIC_API_URL}/events`,
        );
    });

    it('drops empty params, stringifies scalars, flattens arrays', async () => {
        const fetchMock = mockFetch();
        const { apiClient } = loadClient();

        await apiClient<unknown, Record<string, unknown>>('/events', {
            params: {
                gone: null,
                missing: undefined,
                featured: true,
                hidden: false,
                limit: 0,
                status: [['scheduled', null], 'finished'],
                filter: { nested: 'x' },
            },
        });

        const { searchParams } = lastCall(fetchMock).url;
        expect([...searchParams.entries()]).toEqual([
            ['featured', 'true'],
            ['hidden', 'false'],
            ['limit', '0'],
            ['status', 'scheduled'],
            ['status', 'finished'],
        ]);
    });
});

describe('apiClient Content-Type', () => {
    it.each(['POST', 'PUT', 'PATCH'])('sets JSON for %s', async method => {
        const fetchMock = mockFetch();
        const { apiClient } = loadClient();

        await apiClient('/example-post', { method, body: '{}' });

        expect(sentHeaders(fetchMock).get('Content-Type')).toBe('application/json');
    });

    it.each([
        ['GET', 'GET'],
        ['DELETE', 'DELETE'],
        ['no method', undefined],
    ])('sets none for %s', async (_label, method) => {
        const fetchMock = mockFetch();
        const { apiClient } = loadClient();

        await apiClient('/events', { method });

        expect(sentHeaders(fetchMock).has('Content-Type')).toBe(false);
    });

    it('sets none for a FormData body', async () => {
        const fetchMock = mockFetch();
        const { apiClient } = loadClient();
        const body = new FormData();
        body.append('name', 'value');

        await apiClient('/upload', { method: 'POST', body });

        expect(sentHeaders(fetchMock).has('Content-Type')).toBe(false);
        expect(lastCall(fetchMock).init.body).toBe(body);
    });

    it('lets a caller header override it', async () => {
        const fetchMock = mockFetch();
        const { apiClient } = loadClient();

        await apiClient('/example-post', {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain' },
        });

        expect(sentHeaders(fetchMock).get('Content-Type')).toBe('text/plain');
    });
});

describe('apiClient Origin', () => {
    it.each(['POST', 'PUT', 'PATCH', 'DELETE', 'post'])(
        'sends the website origin on %s',
        async method => {
            const fetchMock = mockFetch();
            const { apiClient } = loadClient();

            await apiClient('/example-post', { method });

            expect(sentHeaders(fetchMock).get('Origin')).toBe(DEV_WEB_ORIGIN);
        },
    );

    it.each([
        ['GET', 'GET'],
        ['no method', undefined],
    ])('sends no origin for %s', async (_label, method) => {
        const fetchMock = mockFetch();
        const { apiClient } = loadClient();

        await apiClient('/events', { method });

        expect(sentHeaders(fetchMock).has('Origin')).toBe(false);
    });

    it('lets a caller origin win', async () => {
        const fetchMock = mockFetch();
        const { apiClient } = loadClient();

        await apiClient('/example-post', {
            method: 'POST',
            headers: { Origin: 'https://other.example.com' },
        });

        expect(sentHeaders(fetchMock).get('Origin')).toBe('https://other.example.com');
    });

    it('refuses a write without a configured origin', async () => {
        mockMissingEnv('EXPO_PUBLIC_WEB_ORIGIN');
        const fetchMock = mockFetch();
        const { apiClient } = loadClient();

        await expect(apiClient('/example-post', { method: 'POST' })).rejects.toThrow(
            'EXPO_PUBLIC_WEB_ORIGIN environment variable is not configured',
        );
        expect(fetchMock).not.toHaveBeenCalled();
    });

    it('still reads without a configured origin', async () => {
        mockMissingEnv('EXPO_PUBLIC_WEB_ORIGIN');
        const fetchMock = mockFetch();
        const { apiClient } = loadClient();

        await expect(apiClient('/events')).resolves.toEqual(success);
        expect(fetchMock).toHaveBeenCalledTimes(1);
    });
});

describe('apiClient User-Agent', () => {
    it.each(['GET', 'POST', 'DELETE'])('sends the neutral User-Agent on %s', async method => {
        const fetchMock = mockFetch();
        const { apiClient } = loadClient();

        await apiClient('/events', { method });

        expect(sentHeaders(fetchMock).get('User-Agent')).toBe('Mozilla/5.0 (compatible)');
    });

    it('keeps it over a caller User-Agent', async () => {
        const fetchMock = mockFetch();
        const { apiClient } = loadClient();

        await apiClient('/events', { headers: { 'User-Agent': 'okhttp/4.12.0' } });

        expect(sentHeaders(fetchMock).get('User-Agent')).toBe('Mozilla/5.0 (compatible)');
    });

    it('names no platform', () => {
        const { NEUTRAL_USER_AGENT } = jest.requireActual<
            typeof import('@/shared/config/user-agent')
        >('@/shared/config/user-agent');

        expect(NEUTRAL_USER_AGENT).not.toMatch(
            /expo|okhttp|cfnetwork|darwin|dalvik|ios|iphone|ipad|android|mobile|app|react/i,
        );
    });
});

describe('apiClient request options', () => {
    it('omits credentials unless the caller sets them', async () => {
        const fetchMock = mockFetch();
        const { apiClient } = loadClient();

        await apiClient('/events');
        expect(lastCall(fetchMock).init.credentials).toBe('omit');

        await apiClient('/events', { credentials: 'include' });
        expect(lastCall(fetchMock).init.credentials).toBe('include');
    });

    it('uses fetchImpl instead of the global fetch', async () => {
        const globalFetch = mockFetch();
        const fetchImpl = fakeFetch();
        const { apiClient } = loadClient();

        await apiClient('/events', {
            fetchImpl: fetchImpl as unknown as typeof fetch,
        });

        expect(fetchImpl).toHaveBeenCalledTimes(1);
        expect(globalFetch).not.toHaveBeenCalled();
    });

    it('keeps its own options out of the fetch init', async () => {
        const fetchImpl = fakeFetch();
        const { apiClient } = loadClient();

        await apiClient('/events', {
            method: 'GET',
            params: { limit: 1, offset: 0 },
            reportUnauthorized: false,
            fetchImpl: fetchImpl as unknown as typeof fetch,
        });

        expect(Object.keys(lastCall(fetchImpl).init).sort()).toEqual([
            'credentials',
            'headers',
            'method',
        ]);
    });

    it('rejects when the API URL is not configured', async () => {
        mockMissingEnv('EXPO_PUBLIC_API_URL');
        const fetchMock = mockFetch();
        const { apiClient } = loadClient();

        await expect(apiClient('/events')).rejects.toThrow(
            'EXPO_PUBLIC_API_URL environment variable is not configured',
        );
        expect(fetchMock).not.toHaveBeenCalled();
    });
});

describe('apiClient responses', () => {
    it('resolves a 2xx answer to the untouched body', async () => {
        mockFetch(jsonResponse(200, success));
        const { apiClient } = loadClient();

        await expect(apiClient('/events')).resolves.toBe(success);
    });

    it.each([
        [notFound, 'Event not found', 422],
        [validationError, 'Invalid input data was provided.', 422],
        [badRequest, 'Bad Request', 400],
        [signedOut, 'Unauthorized error.', 401],
    ])('rejects a JSON error body with an ApiError (%#)', async (body, message, status) => {
        mockFetch(jsonResponse(status, body));
        const { apiClient, isApiError } = loadClient();

        const error = await captureError(apiClient('/events'));

        expect(isApiError(error)).toBe(true);
        expect(error).toBeInstanceOf(Error);
        expect(error).toMatchObject({ message, status, data: body });
    });

    it('falls back to "API Error" when the body has no message', async () => {
        mockFetch(jsonResponse(500, { ...badRequest, code: 500, message: '' }));
        const { apiClient } = loadClient();

        await expect(apiClient('/events')).rejects.toThrow('API Error');
    });

    it('rejects a non-JSON error body with the HTTP status', async () => {
        mockFetch(htmlResponse(502));
        const { apiClient, isApiError } = loadClient();

        const error = await captureError(apiClient('/events'));

        expect(isApiError(error)).toBe(true);
        expect(error).toMatchObject({
            message: 'HTTP error! status: 502',
            status: 502,
        });
        expect(error).not.toHaveProperty('data');
    });
});

describe('apiClient error reporting', () => {
    it.each([
        ['404', htmlResponse(404), {}],
        ['422', jsonResponse(422, notFound), {}],
        [
            '401 with reportUnauthorized false',
            jsonResponse(401, signedOut),
            { reportUnauthorized: false },
        ],
    ])('does not report %s', async (_label, response, config) => {
        mockFetch(response);
        const { apiClient, report } = loadClient();

        await captureError(apiClient('/predictions/me/profile', config));

        expect(report).not.toHaveBeenCalled();
    });

    it('reports a 401 by default, with the body', async () => {
        mockFetch(jsonResponse(401, signedOut));
        const { apiClient, report } = loadClient();

        const error = await captureError(apiClient('/predictions/me/profile'));

        expect(report).toHaveBeenCalledTimes(1);
        expect(report).toHaveBeenCalledWith(error, {
            endpoint: '/predictions/me/profile',
            status: 401,
            method: 'GET',
            errorData: signedOut,
        });
    });

    it('reports a 500 with the method used', async () => {
        mockFetch(htmlResponse(500));
        const { apiClient, report } = loadClient();

        const error = await captureError(apiClient('/example-post', { method: 'POST' }));

        expect(report).toHaveBeenCalledTimes(1);
        expect(report).toHaveBeenCalledWith(error, {
            endpoint: '/example-post',
            status: 500,
            method: 'POST',
        });
    });
});
