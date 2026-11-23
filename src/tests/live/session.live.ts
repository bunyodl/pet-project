/*
 * Session module against the dev API, with the existing web test account.
 * One ordered run, two sign-ins at most, nothing created or changed on dev.
 * Credentials come only from the environment; no cookie, token or response
 * body is printed.
 */
import { authenticatedApiClient } from '@/entities/user/api/authenticated-api-client';

import { authClient } from '@/shared/lib/session/auth-client';
import type { UserDetails } from '@/shared/lib/session/auth-types';
import { getSessionCookie } from '@/shared/lib/session/session-store';

import {
    assertLive,
    describeSignedIn,
    LIVE_API_URL,
    liveCredentials,
    pause,
} from './live-env';

assertLive();

const API_ORIGIN = new URL(LIVE_API_URL).origin;
const PROFILE = '/predictions/me/profile';

interface LiveBody {
    code: number;
}

// Built by hand, nothing from the module: the dev API's own answer.
async function handBuilt(path: string, init: RequestInit, cookie: string) {
    const response = await fetch(`${API_ORIGIN}/api/v1${path}`, {
        ...init,
        credentials: 'omit',
        headers: { 'Content-Type': 'application/json', Cookie: cookie },
    });
    const text = await response.text();
    return { status: response.status, json: JSON.parse(text) as unknown };
}

async function rejection(promise: Promise<unknown>) {
    return promise.then(
        () => undefined,
        (error: unknown) => error as { status?: number; message: string },
    );
}

describeSignedIn('session on dev', () => {
    const credentials = liveCredentials();
    let user: UserDetails;
    let oldCookie = '';

    beforeAll(() => {
        assertLive();
    });
    afterEach(() => pause(500));

    it('signs in by e-mail and stores the session cookie', async () => {
        const { data, error } = await authClient.signIn.email({
            email: credentials?.email ?? '',
            password: credentials?.password ?? '',
        });

        expect(error).toBeNull();
        expect(data?.user.username).toEqual(expect.any(String));
        user = data?.user as UserDetails;
        oldCookie = (await getSessionCookie()) ?? '';
        expect(oldCookie.startsWith('__Secure-greyball.session_token=')).toBe(
            true,
        );
    });

    it('reads the same user back with get-session', async () => {
        const { data, error } = await authClient.getSession();

        expect(error).toBeNull();
        expect(data?.user.id).toBe(user.id);
    });

    it('reads the prediction profile through the authenticated client', async () => {
        const body = await authenticatedApiClient<LiveBody>(PROFILE);

        expect(body.code).toBe(200);
    });

    it('makes a Better Auth write with the cookie and Origin', async () => {
        const { error } = await authClient.updateUser({ name: user.name });

        expect(error).toBeNull();
    });

    it('refuses a cookie write without Origin, accepts it with Origin', async () => {
        const bare = await handBuilt(
            '/predictions',
            { method: 'POST', body: '{}' },
            oldCookie,
        );
        expect(bare.status).toBe(403);

        const failure = await rejection(
            authenticatedApiClient('/predictions', {
                method: 'POST',
                body: '{}',
            }),
        );
        expect([400, 422]).toContain(failure?.status);
    });

    it('signs out: the cookie is gone and the server revoked it', async () => {
        const { error } = await authClient.signOut();
        expect(error).toBeNull();
        expect(await getSessionCookie()).toBeNull();

        const old = await handBuilt('/auth/get-session', {}, oldCookie);
        expect(old.json).toBeNull();

        const failure = await rejection(authenticatedApiClient(PROFILE));
        expect(failure?.status).toBe(401);
        expect(failure?.message).toContain('session has ended');
    });

    it('signs in by username, then signs out', async () => {
        // The sign-in limit is 3 per 10 s.
        await pause(4000);
        const { data, error } = await authClient.signIn.username({
            username: user.username,
            password: credentials?.password ?? '',
        });
        expect(error).toBeNull();
        expect(data?.user.id).toBe(user.id);

        const out = await authClient.signOut();
        expect(out.error).toBeNull();
    });
});
