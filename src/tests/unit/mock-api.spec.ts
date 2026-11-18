import { envelope, jsonFixture, mockApi } from '@/tests/mocks/mock-api';

const api = 'https://dev.api.greyball.com/api/v1';

let topLevelError: unknown;
try {
    mockApi();
} catch (error) {
    topLevelError = error;
}

describe('mockApi', () => {
    it('throws when called outside a test', () => {
        expect(topLevelError).toEqual(
            new Error('call mockApi() inside a test or beforeEach'),
        );
    });

    it('answers a GET with the fixture and its status', async () => {
        mockApi()
            .on('GET', '/events', jsonFixture('event/get-events/scheduled'))
            .on(
                'GET',
                /^\/events\/[^/]+\/details$/,
                jsonFixture('event/get-event-details/error-unknown-slug'),
            );

        const ok = await fetch(`${api}/events?limit=3&offset=0`);
        expect(ok.status).toBe(200);
        expect(ok.ok).toBe(true);
        expect(ok.headers.get('content-type')).toContain('application/json');
        expect(await ok.json()).toEqual(
            jsonFixture('event/get-events/scheduled').json,
        );

        const missing = await fetch(`${api}/events/nope/details`);
        expect(missing.status).toBe(422);
        expect(missing.ok).toBe(false);
        expect(await missing.json()).toMatchObject({ data: { code: 1000 } });
    });

    it('matches query entries, the route registered last winning', async () => {
        mockApi()
            .on('GET', '/events', { json: 'any' })
            .on(
                'GET',
                '/events',
                { json: 'scheduled' },
                {
                    query: { status: 'scheduled' },
                },
            )
            .on(
                'GET',
                '/events',
                { json: 'both' },
                {
                    query: { status: ['finished', 'cancelled'] },
                },
            );

        const read = (query: string) =>
            fetch(`${api}/events?${query}`).then(res => res.json());
        expect(await read('status=scheduled&limit=3')).toBe('scheduled');
        expect(await read('status=finished&status=cancelled')).toBe('both');
        expect(await read('status=finished')).toBe('any');
    });

    it('rejects an unmatched method or path, naming the routes', async () => {
        mockApi().on('GET', '/events', { json: [] });

        await expect(
            fetch(`${api}/events`, { method: 'POST' }),
        ).rejects.toThrow(
            `mockApi: no route for POST ${api}/events. ` +
                'Registered routes: GET /events',
        );
        await expect(fetch(`${api}/fighters?limit=1`)).rejects.toThrow(
            `mockApi: no route for GET ${api}/fighters?limit=1. ` +
                'Registered routes: GET /events',
        );
    });

    it('rejects a request to another host', async () => {
        mockApi().on('GET', '/events', { json: [] });

        await expect(fetch('https://api.example.com/events')).rejects.toThrow(
            'mockApi: GET https://api.example.com/events is not on the API ' +
                `host ${api}. Registered routes: GET /events`,
        );
    });

    it('fails the request like a dropped connection', async () => {
        mockApi().on('GET', '/regions', 'network-error');

        await expect(fetch(`${api}/regions`)).rejects.toEqual(
            new TypeError('Network request failed'),
        );
    });

    it('passes headers and the parsed body to a function reply', async () => {
        const reply = jest.fn(async () => ({
            status: 201,
            json: envelope({ saved: true }, 201),
        }));
        mockApi().on('POST', '/support-request', reply);

        const res = await fetch(`${api}/support-request`, {
            method: 'POST',
            headers: { Origin: 'https://www.dev.greyball.com' },
            body: JSON.stringify({ name: 'QA test' }),
        });

        expect(res.status).toBe(201);
        const [call] = reply.mock.calls[0] as unknown as [
            { headers: Headers; body: unknown; path: string },
        ];
        expect(call.path).toBe('/support-request');
        expect(call.headers.get('origin')).toBe('https://www.dev.greyball.com');
        expect(call.body).toEqual({ name: 'QA test' });
    });

    it('returns several Set-Cookie headers', async () => {
        mockApi().on('POST', '/auth/sign-in/email', {
            json: null,
            headers: { 'Set-Cookie': ['a=fake-1; Path=/', 'b=fake-2; Path=/'] },
        });

        const res = await fetch(`${api}/auth/sign-in/email`, {
            method: 'POST',
        });

        expect(res.headers.getSetCookie()).toEqual([
            'a=fake-1; Path=/',
            'b=fake-2; Path=/',
        ]);
    });

    it('records the calls', async () => {
        const fake = mockApi()
            .on('GET', '/events', { json: [] })
            .on('GET', '/regions', { json: [] });

        await fetch(`${api}/events?limit=1&offset=0`);
        await fetch(`${api}/regions`);

        expect(fake.calls.map(call => call.path)).toEqual([
            '/events',
            '/regions',
        ]);
        const [call] = fake.callsTo('GET', '/events');
        expect(call?.url.searchParams.get('limit')).toBe('1');
        expect(call?.body).toBeUndefined();
    });

    it('starts the next test with no routes and the guard back', async () => {
        expect(mockApi().calls).toEqual([]);
        await expect(fetch(`${api}/events`)).rejects.toThrow(
            'Registered routes: none',
        );
    });

    it('puts the network guard back after a test', async () => {
        await expect(fetch(`${api}/events`)).rejects.toThrow(
            'Unit tests must not use the network',
        );
    });

    describe('set up in beforeEach', () => {
        beforeEach(() => {
            mockApi().on(
                'GET',
                '/regions',
                jsonFixture('region/get-regions/all'),
            );
        });

        it('serves the routes registered there', async () => {
            const res = await fetch(`${api}/regions`);
            expect(res.status).toBe(200);
        });
    });

    it('takes the status from the envelope, else 200', () => {
        expect(jsonFixture('user/auth-get-session/signed-out')).toEqual({
            status: 200,
            json: null,
        });
        expect(
            jsonFixture('organization/get-organization-events/error-no-status'),
        ).toMatchObject({ status: 400 });
    });
});
