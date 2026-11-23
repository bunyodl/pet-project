import type { QueryClient } from '@tanstack/react-query';
import { act } from '@testing-library/react-native';

import { useSignUpMutation } from '@/features/auth-sign-up/model/hooks/use-sign-up-mutation';

import { userQueryKeys } from '@/shared/lib/user-query-keys';

import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import { renderHookWithProviders } from '@/tests/mocks/render-with-providers';

const PASSWORD = 'Made-up-pass1!';
const FALLBACK = 'Failed to sign up. Please try again.';
const PATH = '/auth/sign-up/email';
// No recording of a sign-up answer: no test may create an account, so the
// success body is constructed from the production schema.
const SUCCESS = jsonFixture('user/auth-sign-up-email/constructed-success');

const clients: QueryClient[] = [];

async function signUp(api = mockApi()) {
    const hook = await renderHookWithProviders(() => useSignUpMutation());
    clients.push(hook.queryClient);
    const run = () =>
        hook.result.current.mutateAsync({
            data: {
                username: 'ace_fan',
                email: 'ace@example.com',
                password: PASSWORD,
                confirmPassword: PASSWORD,
            },
        });
    return { ...hook, api, run };
}

describe('useSignUpMutation', () => {
    // Open mutation timers keep Jest from exiting.
    afterEach(() => {
        for (const client of clients.splice(0)) client.clear();
    });

    it('sends the name, username, e-mail and password only', async () => {
        const api = mockApi().on('POST', PATH, SUCCESS);
        const { run } = await signUp(api);

        await act(async () => {
            await run();
        });

        expect(api.calls).toHaveLength(1);
        expect(api.calls[0]?.body).toEqual({
            name: 'ace_fan',
            username: 'ace_fan',
            email: 'ace@example.com',
            password: PASSWORD,
        });
    });

    it('signs the user in and drops the previous private predictions', async () => {
        const api = mockApi().on('POST', PATH, SUCCESS);
        const { run, queryClient } = await signUp(api);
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

    it('shows the API message for a taken username as sent', async () => {
        // No recording of this answer yet (GM-290 records it): the code and
        // status come from the backend's own tests.
        const api = mockApi().on('POST', PATH, {
            status: 400,
            json: {
                code: 'USERNAME_IS_ALREADY_TAKEN',
                message: 'Username is already taken. Please try another.',
            },
        });
        const { run } = await signUp(api);

        await act(async () => {
            await expect(run()).rejects.toThrow(
                'Username is already taken. Please try another.',
            );
        });
    });

    it('shows the fallback when the request gets no answer', async () => {
        const api = mockApi().on('POST', PATH, 'network-error');
        const { run } = await signUp(api);

        await act(async () => {
            await expect(run()).rejects.toThrow(FALLBACK);
        });
    });
});
