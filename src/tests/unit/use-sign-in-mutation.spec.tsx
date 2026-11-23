import type { QueryClient } from '@tanstack/react-query';
import { act } from '@testing-library/react-native';

import { useSignInMutation } from '@/features/auth-sign-in/model/hooks/use-sign-in-mutation';

import { userQueryKeys } from '@/shared/lib/user-query-keys';

import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import { renderHookWithProviders } from '@/tests/mocks/render-with-providers';

const PASSWORD = 'made-up-password';
const FALLBACK = 'Failed to sign in. Please try again.';
const SUCCESS = jsonFixture('user/auth-sign-in-email/success');
const INVALID = jsonFixture(
    'user/auth-sign-in-email/error-invalid-credentials',
    401,
);

const clients: QueryClient[] = [];

async function signIn(identifier: string, api = mockApi()) {
    const hook = await renderHookWithProviders(() => useSignInMutation());
    const run = () =>
        hook.result.current.mutateAsync({
            data: { identifier, password: PASSWORD },
        });
    clients.push(hook.queryClient);
    return { ...hook, api, run };
}

describe('useSignInMutation', () => {
    // Open mutation timers keep Jest from exiting.
    afterEach(() => {
        for (const client of clients.splice(0)) client.clear();
    });

    it('posts an e-mail identifier to the e-mail route', async () => {
        const api = mockApi().on('POST', '/auth/sign-in/email', SUCCESS);
        const { run } = await signIn('ace@example.com', api);

        await act(async () => {
            await run();
        });

        expect(api.calls).toHaveLength(1);
        expect(api.calls[0]?.body).toEqual({
            email: 'ace@example.com',
            password: PASSWORD,
        });
    });

    it('posts anything else to the username route, as typed', async () => {
        const api = mockApi().on('POST', '/auth/sign-in/username', SUCCESS);
        const { run } = await signIn('Ace_Fan', api);

        await act(async () => {
            await run();
        });

        expect(api.calls[0]?.path).toBe('/auth/sign-in/username');
        expect(api.calls[0]?.body).toEqual({
            username: 'Ace_Fan',
            password: PASSWORD,
        });
    });

    it('seeds the user and drops the previous private predictions', async () => {
        const api = mockApi().on('POST', '/auth/sign-in/email', SUCCESS);
        const { run, queryClient } = await signIn('ace@example.com', api);
        queryClient.setQueryData(['prediction', 'profile', 'me'], {
            old: true,
        });
        queryClient.setQueryData(['event', 'x'], { keep: true });

        let user: unknown;
        await act(async () => {
            user = await run();
        });

        expect(queryClient.getQueryData(userQueryKeys.me())).toBe(user);
        expect(user).not.toHaveProperty('token');
        expect(
            queryClient.getQueryData(['prediction', 'profile', 'me']),
        ).toBeUndefined();
        expect(queryClient.getQueryData(['event', 'x'])).toEqual({
            keep: true,
        });
    });

    it('reads the API message of a 401', async () => {
        const api = mockApi().on('POST', '/auth/sign-in/email', INVALID);
        const { run } = await signIn('ace@example.com', api);

        await act(async () => {
            await expect(run()).rejects.toThrow('Invalid email or password');
        });
    });

    it('uses the design copy for a 401 without a message', async () => {
        const api = mockApi().on('POST', '/auth/sign-in/email', {
            status: 401,
            json: {},
        });
        const { run } = await signIn('ace@example.com', api);

        await act(async () => {
            await expect(run()).rejects.toThrow(
                "That email and password don't match. Try again or reset your password.",
            );
        });
    });

    it('tells a rate-limited user to wait', async () => {
        // No recording of a 429 yet.
        const api = mockApi().on('POST', '/auth/sign-in/email', {
            status: 429,
            json: {},
        });
        const { run } = await signIn('ace@example.com', api);

        await act(async () => {
            await expect(run()).rejects.toThrow(
                'Too many attempts. Please wait a moment and try again.',
            );
        });
    });

    it('shows the fallback when the request gets no answer', async () => {
        const api = mockApi().on(
            'POST',
            '/auth/sign-in/email',
            'network-error',
        );
        const { run } = await signIn('ace@example.com', api);

        await act(async () => {
            await expect(run()).rejects.toThrow(FALLBACK);
        });
    });
});
