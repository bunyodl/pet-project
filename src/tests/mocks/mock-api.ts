import { type Envelope, fixture, isEnvelope } from './fixtures';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface MockResponse {
    status?: number;
    json?: unknown;
    text?: string;
    /** An array value becomes repeated headers (several `Set-Cookie`). */
    headers?: Record<string, string | string[]>;
}

export interface MockApiCall {
    method: string;
    url: URL;
    /** The path below `EXPO_PUBLIC_API_URL`, such as `/events`. */
    path: string;
    headers: Headers;
    /** The parsed JSON for a JSON string body, otherwise the raw body. */
    body: unknown;
    init: RequestInit | undefined;
}

export type MockReply =
    | MockResponse
    | 'network-error'
    | ((call: MockApiCall) => MockReply | Promise<MockReply>);

interface RouteOptions {
    query?: Record<string, string | string[]>;
}

export interface MockApi {
    on(
        method: HttpMethod,
        path: string | RegExp,
        reply: MockReply,
        options?: RouteOptions,
    ): MockApi;
    readonly calls: MockApiCall[];
    callsTo(method: HttpMethod, path: string | RegExp): MockApiCall[];
}

interface Route {
    method: HttpMethod;
    path: string | RegExp;
    reply: MockReply;
    query: Record<string, string | string[]>;
}

let active: { routes: Route[]; calls: MockApiCall[] } | undefined;
let baselineFetch: typeof fetch | undefined;

/** Called by jest.setup.ts with the fetch every test starts with. */
export function setBaselineFetch(value: typeof fetch): void {
    baselineFetch = value;
}

/** Called after every test by jest.setup-after-env.ts. */
export function resetMockApi(): void {
    if (active) {
        active.routes.length = 0;
        active.calls.length = 0;
        active = undefined;
    }
    if (baselineFetch) {
        globalThis.fetch = baselineFetch;
    }
}

function isRequest(input: unknown): input is Request {
    return typeof Request !== 'undefined' && input instanceof Request;
}

function requestUrl(input: RequestInfo | URL): string {
    if (typeof input === 'string') {
        return input;
    }
    return input instanceof URL ? input.href : input.url;
}

function requestMethod(input: RequestInfo | URL, init?: RequestInit): string {
    const method = init?.method ?? (isRequest(input) ? input.method : 'GET');
    return method.toUpperCase();
}

/** `GET https://…`, for error messages. */
export function describeRequest(
    input: RequestInfo | URL,
    init?: RequestInit,
): string {
    return `${requestMethod(input, init)} ${requestUrl(input)}`;
}

function samePath(pattern: string | RegExp, path: string): boolean {
    return typeof pattern === 'string' ? pattern === path : pattern.test(path);
}

function queryMatches(route: Route, url: URL): boolean {
    return Object.entries(route.query).every(([key, expected]) => {
        const actual = url.searchParams.getAll(key);
        const values = Array.isArray(expected) ? expected : [expected];
        return values.every(value => actual.includes(value));
    });
}

function describeRoutes(routes: Route[]): string {
    if (routes.length === 0) {
        return 'none';
    }
    return routes
        .map(route => {
            const query = new URLSearchParams();
            for (const [key, value] of Object.entries(route.query)) {
                for (const item of [value].flat()) {
                    query.append(key, item);
                }
            }
            const search = query.toString();
            const suffix = search ? `?${search}` : '';
            return `${route.method} ${String(route.path)}${suffix}`;
        })
        .join(', ');
}

async function readBody(
    input: RequestInfo | URL,
    init: RequestInit | undefined,
): Promise<unknown> {
    const raw =
        init?.body ??
        (isRequest(input) && input.body ? await input.clone().text() : null);
    if (typeof raw !== 'string') {
        return raw ?? undefined;
    }
    try {
        return JSON.parse(raw) as unknown;
    } catch {
        return raw;
    }
}

function toResponse(reply: MockResponse): Response {
    const headers = new Headers();
    for (const [name, value] of Object.entries(reply.headers ?? {})) {
        for (const item of [value].flat()) {
            headers.append(name, item);
        }
    }
    let body: string | null = reply.text ?? null;
    if (reply.json !== undefined) {
        body = JSON.stringify(reply.json);
        if (!headers.has('content-type')) {
            headers.set('content-type', 'application/json; charset=utf-8');
        }
    }
    return new Response(body, { status: reply.status ?? 200, headers });
}

async function resolveReply(
    reply: MockReply,
    call: MockApiCall,
): Promise<Response> {
    const value = typeof reply === 'function' ? await reply(call) : reply;
    if (typeof value === 'function') {
        return resolveReply(value, call);
    }
    if (value === 'network-error') {
        throw new TypeError('Network request failed');
    }
    return toResponse(value);
}

function createFakeFetch(state: NonNullable<typeof active>): typeof fetch {
    return async (input, init) => {
        const base = new URL(process.env.EXPO_PUBLIC_API_URL ?? '');
        const basePath = base.pathname.replace(/\/$/, '');
        const url = new URL(requestUrl(input));
        const method = requestMethod(input, init);
        const routes = `Registered routes: ${describeRoutes(state.routes)}`;
        const onApi =
            url.origin === base.origin &&
            (url.pathname === basePath ||
                url.pathname.startsWith(`${basePath}/`));
        if (!onApi) {
            throw new Error(
                `mockApi: ${method} ${url.href} is not on the API host ` +
                    `${base.href}. ${routes}`,
            );
        }
        const call: MockApiCall = {
            method,
            url,
            path: url.pathname.slice(basePath.length),
            headers: new Headers(
                init?.headers ?? (isRequest(input) ? input.headers : {}),
            ),
            body: await readBody(input, init),
            init,
        };
        state.calls.push(call);
        const route = state.routes.findLast(
            candidate =>
                candidate.method === method &&
                samePath(candidate.path, call.path) &&
                queryMatches(candidate, url),
        );
        if (!route) {
            throw new Error(
                `mockApi: no route for ${method} ${url.href}. ${routes}`,
            );
        }
        return resolveReply(route.reply, call);
    };
}

/**
 * Replaces `fetch` with a fake API until the end of the current test.
 * Call it inside a test or a `beforeEach`.
 */
export function mockApi(): MockApi {
    if (expect.getState().currentTestName === undefined) {
        throw new Error('call mockApi() inside a test or beforeEach');
    }
    const state = active ?? { routes: [], calls: [] };
    active = state;
    globalThis.fetch = createFakeFetch(state);
    const api: MockApi = {
        on(method, path, reply, options) {
            state.routes.push({
                method,
                path,
                reply,
                query: options?.query ?? {},
            });
            return api;
        },
        get calls() {
            return state.calls;
        },
        callsTo(method, path) {
            return state.calls.filter(
                call => call.method === method && samePath(path, call.path),
            );
        },
    };
    return api;
}

/**
 * A recorded fixture as the reply body. The status is the envelope's `code`;
 * a body without an envelope answers 200, except an `error-…` fixture, which
 * needs its recorded status passed in.
 */
export function jsonFixture(id: string, status?: number): MockResponse {
    const json = fixture(id);
    if (status !== undefined) {
        return { status, json };
    }
    if (isEnvelope(json)) {
        return { status: json.code, json };
    }
    if (id.split('/').pop()?.startsWith('error-')) {
        throw new Error(
            `jsonFixture("${id}"): the body has no envelope; ` +
                'pass its recorded status',
        );
    }
    return { status: 200, json };
}

/**
 * A success envelope for a route that has no recording yet. Mark every use
 * with a comment naming the missing recording.
 */
export function envelope<T>(data: T, code = 200): Envelope<T> {
    return { code, message: 'Success.', data, timestamp: Date.now() };
}
