import { SESSION_COOKIE_NAME } from '@/shared/lib/session/session-cookie';

import { envelope, jsonFixture, mockApi } from '@/tests/mocks/mock-api';

const WEB_ORIGIN = 'https://www.dev.greyball.com';
const FAKE_COOKIE = `${SESSION_COOKIE_NAME}=fake-token.fake-signature`;
const SIGNED_OUT = jsonFixture(
    'prediction/get-predictions-me-profile/error-signed-out',
);
const LIVE_SESSION = {
    json: {
        user: { id: '42', name: 'Ace Fan', email: 'ace@example.com' },
        session: { expiresAt: '2026-12-01T00:00:00.000Z' },
    },
};

// The session store keeps its cookie in memory: a fresh copy per test.
function load() {
    jest.resetModules();
    const store =
        require('@/shared/lib/session/session-store') as typeof import('@/shared/lib/session/session-store');
    const { setErrorReporter } =
        require('@/shared/lib/error-reporter') as typeof import('@/shared/lib/error-reporter');
    const { authenticatedApiClient } =
        require('@/entities/user/api/authenticated-api-client') as typeof import('@/entities/user/api/authenticated-api-client');
    const reporter = jest.fn();
    setErrorReporter(reporter);
    const ended = jest.fn();
    store.onSessionEnded(ended);
    return { store, authenticatedApiClient, reporter, ended };
}

describe('authenticatedApiClient', () => {
    it('sends the session cookie, and Origin only on writes', async () => {
        const { store, authenticatedApiClient } = load();
        await store.setSessionCookie(FAKE_COOKIE);
        // Constructed: no recording of a signed-in write exists.
        const api = mockApi()
            .on('GET', '/predictions', { json: envelope({}) })
            .on('POST', '/predictions', { json: envelope({}) });

        await authenticatedApiClient('/predictions');
        await authenticatedApiClient('/predictions', {
            method: 'POST',
            body: '{}',
        });

        const [read, write] = api.calls;
        expect(read?.headers.get('cookie')).toBe(FAKE_COOKIE);
        expect(read?.headers.has('origin')).toBe(false);
        expect(read?.init?.credentials).toBe('omit');
        expect(write?.headers.get('cookie')).toBe(FAKE_COOKIE);
        expect(write?.headers.get('origin')).toBe(WEB_ORIGIN);
    });

    it('ends the session on a 401 when get-session finds none', async () => {
        const { store, authenticatedApiClient, reporter, ended } = load();
        await store.setSessionCookie(FAKE_COOKIE);
        mockApi()
            .on('GET', '/predictions', SIGNED_OUT)
            .on('GET', '/auth/get-session', { json: null });

        await expect(
            authenticatedApiClient('/predictions'),
        ).rejects.toMatchObject({
            status: 401,
            message: 'Your session has ended. Please sign in again.',
        });

        expect(ended).toHaveBeenCalled();
        expect(await store.getSessionCookie()).toBeNull();
        expect(reporter).not.toHaveBeenCalled();
    });

    it('reports a 401 while the session is live and keeps the cookie', async () => {
        const { store, authenticatedApiClient, reporter, ended } = load();
        await store.setSessionCookie(FAKE_COOKIE);
        mockApi()
            .on('GET', '/predictions', SIGNED_OUT)
            .on('GET', '/auth/get-session', LIVE_SESSION);

        const failure = await authenticatedApiClient('/predictions').then(
            () => undefined,
            (error: Error & { status?: number }) => error,
        );

        expect(failure?.message).toBe(
            'Something went wrong. Please try again.',
        );
        expect(failure?.status).toBeUndefined();
        expect(reporter).toHaveBeenCalledTimes(1);
        expect(reporter.mock.calls[0]?.[1]).toMatchObject({
            endpoint: '/predictions',
            status: 401,
        });
        expect(ended).not.toHaveBeenCalled();
        expect(await store.getSessionCookie()).toBe(FAKE_COOKIE);
    });

    it('turns a network error into a 401 when no session is left', async () => {
        const { store, authenticatedApiClient, ended } = load();
        await store.setSessionCookie(FAKE_COOKIE);
        mockApi()
            .on('GET', '/predictions', 'network-error')
            .on('GET', '/auth/get-session', { json: null });

        await expect(
            authenticatedApiClient('/predictions'),
        ).rejects.toMatchObject({ status: 401 });

        expect(ended).toHaveBeenCalled();
    });

    it('rethrows a network error while the session is live', async () => {
        const { store, authenticatedApiClient, ended } = load();
        await store.setSessionCookie(FAKE_COOKIE);
        mockApi()
            .on('GET', '/predictions', 'network-error')
            .on('GET', '/auth/get-session', LIVE_SESSION);

        await expect(
            authenticatedApiClient('/predictions'),
        ).rejects.toBeInstanceOf(TypeError);

        expect(ended).not.toHaveBeenCalled();
    });
});
