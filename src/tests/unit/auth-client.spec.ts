import { NEUTRAL_USER_AGENT } from '@/shared/config/user-agent';
import { SESSION_COOKIE_NAME } from '@/shared/lib/session/session-cookie';

import { mockApi } from '@/tests/mocks/mock-api';

const WEB_ORIGIN = 'https://www.dev.greyball.com';
// Fake values only; the shape follows the API description in GM-011a.
const FAKE_COOKIE = `${SESSION_COOKIE_NAME}=fake-token.fake-signature`;
const FAKE_USER = {
    id: '42',
    name: 'Ace Fan',
    email: 'ace@example.com',
    username: 'ace_fan',
    emailVerified: true,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
};
const SIGN_IN_REPLY = {
    status: 200,
    json: { token: 'fake-json-token', user: FAKE_USER },
    headers: {
        'set-cookie': [
            `${FAKE_COOKIE}; Path=/; Max-Age=604800; Secure`,
            '__Secure-greyball.session_data=fake-data; Path=/; Max-Age=300',
        ],
    },
};

// The session store keeps its cookie in memory: a fresh copy per test.
function load() {
    jest.resetModules();
    return {
        client: require('@/shared/lib/session/auth-client') as typeof import('@/shared/lib/session/auth-client'),
        store: require('@/shared/lib/session/session-store') as typeof import('@/shared/lib/session/session-store'),
    };
}

describe('authClient', () => {
    it('signs in by e-mail and keeps the returned cookie', async () => {
        const { client, store } = load();
        const api = mockApi().on('POST', '/auth/sign-in/email', SIGN_IN_REPLY);

        const result = await client.authClient.signIn.email({
            email: FAKE_USER.email,
            password: 'fake-password',
        });

        const [call] = api.calls;
        expect(call?.headers.get('origin')).toBe(WEB_ORIGIN);
        expect(call?.headers.get('content-type')).toBe('application/json');
        expect(call?.headers.has('cookie')).toBe(false);
        expect(call?.headers.get('user-agent')).toBe(NEUTRAL_USER_AGENT);
        expect(call?.init?.credentials).toBe('omit');
        expect(call?.body).toEqual({
            email: FAKE_USER.email,
            password: 'fake-password',
        });
        expect(result.error).toBeNull();
        expect(result.data).toEqual({ user: FAKE_USER });
        expect(await store.getSessionCookie()).toBe(FAKE_COOKIE);
    });

    it('returns the error of a failed sign-in', async () => {
        const { client, store } = load();
        mockApi().on('POST', '/auth/sign-in/email', {
            status: 401,
            json: {
                code: 'INVALID_EMAIL_OR_PASSWORD',
                message: 'Invalid email or password',
            },
        });

        const result = await client.authClient.signIn.email({
            email: 'nobody@example.com',
            password: 'fake-password',
        });

        expect(result).toEqual({
            data: null,
            error: {
                status: 401,
                code: 'INVALID_EMAIL_OR_PASSWORD',
                message: 'Invalid email or password',
            },
        });
        expect(await store.getSessionCookie()).toBeNull();
    });

    it('reads the session with the cookie and without Origin', async () => {
        const { client, store } = load();
        await store.setSessionCookie(FAKE_COOKIE);
        const api = mockApi().on('GET', '/auth/get-session', {
            json: {
                user: FAKE_USER,
                session: {
                    expiresAt: '2026-12-01T00:00:00.000Z',
                    token: 'fake-session-token',
                },
            },
        });

        const result = await client.authClient.getSession();

        const [call] = api.calls;
        expect(call?.headers.get('cookie')).toBe(FAKE_COOKIE);
        expect(call?.headers.has('origin')).toBe(false);
        expect(call?.headers.get('user-agent')).toBe(NEUTRAL_USER_AGENT);
        expect(result.data).toEqual({
            user: FAKE_USER,
            session: { expiresAt: '2026-12-01T00:00:00.000Z' },
        });
    });

    it('sends no request for the session when no cookie is stored', async () => {
        const { client } = load();
        const api = mockApi();

        const result = await client.authClient.getSession();

        expect(result).toEqual({ data: null, error: null });
        expect(api.calls).toHaveLength(0);
    });

    it('ends the session when the API no longer knows the cookie', async () => {
        const { client, store } = load();
        await store.setSessionCookie(FAKE_COOKIE);
        const ended = jest.fn();
        store.onSessionEnded(ended);
        mockApi().on('GET', '/auth/get-session', { json: null });

        const result = await client.authClient.getSession();

        expect(result).toEqual({ data: null, error: null });
        expect(await store.getSessionCookie()).toBeNull();
        expect(ended).toHaveBeenCalledTimes(1);
    });

    it('ends the session on sign-out, even without Set-Cookie', async () => {
        const { client, store } = load();
        await store.setSessionCookie(FAKE_COOKIE);
        mockApi().on('POST', '/auth/sign-out', { json: { success: true } });

        const result = await client.authClient.signOut();

        expect(result.error).toBeNull();
        expect(await store.getSessionCookie()).toBeNull();
    });

    it('rejects on a network failure without the cookie in the message', async () => {
        const { client, store } = load();
        await store.setSessionCookie(FAKE_COOKIE);
        mockApi().on('GET', '/auth/get-session', 'network-error');

        const failure = await client.authClient.getSession().catch(e => e);

        expect(failure).toBeInstanceOf(TypeError);
        expect(String(failure.message)).not.toContain('fake-token');
        expect(await store.getSessionCookie()).toBe(FAKE_COOKIE);
    });

    it('drops a cookie from a response that arrives after the session ended', async () => {
        const { client, store } = load();
        await store.setSessionCookie(FAKE_COOKIE);
        let release: () => void = () => undefined;
        const gate = new Promise<void>(resolve => {
            release = resolve;
        });
        mockApi().on('GET', '/auth/get-session', async () => {
            await gate;
            return {
                json: { user: FAKE_USER, session: { expiresAt: 'x' } },
                headers: { 'set-cookie': `${FAKE_COOKIE}; Max-Age=604800` },
            };
        });

        const pending = client.authClient.getSession();
        await Promise.resolve();
        await store.endSession();
        release();
        await pending;

        expect(await store.getSessionCookie()).toBeNull();
    });
});
