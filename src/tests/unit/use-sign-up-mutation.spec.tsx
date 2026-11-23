import type { QueryClient } from '@tanstack/react-query';
import { act } from '@testing-library/react-native';

import { useSignUpMutation } from '@/features/auth-sign-up/model/hooks/use-sign-up-mutation';

import { userQueryKeys } from '@/shared/lib/user-query-keys';

import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import { renderHookWithProviders } from '@/tests/mocks/render-with-providers';

const PASSWORD = 'Made-up-pass1!';
const FAILED = "Couldn't create your account. Try again.";
const SIGN_UP = '/auth/sign-up/email';
const CHECK = '/auth/is-username-available';
// No recording of a sign-up answer: no test may create an account, so the
// success body is constructed from the production schema.
const SUCCESS = jsonFixture('user/auth-sign-up-email/constructed-success');
const AVAILABLE = jsonFixture(
    'user/auth-is-username-available/constructed-available',
);

const clients: QueryClient[] = [];

async function signUp(api = mockApi()) {
    const hook = await renderHookWithProviders(() => useSignUpMutation());
    clients.push(hook.queryClient);
    const run = () =>
        hook.result.current.mutateAsync({
            data: {
                name: 'Ace Fan',
                email: 'ace@example.com',
                password: PASSWORD,
                agreed: true,
            },
        });
    return { ...hook, api, run };
}

describe('useSignUpMutation', () => {
    // Open mutation timers keep Jest from exiting.
    afterEach(() => {
        for (const client of clients.splice(0)) client.clear();
    });

    it('sends the name, derived username, e-mail and password', async () => {
        const api = mockApi()
            .on('POST', CHECK, AVAILABLE)
            .on('POST', SIGN_UP, SUCCESS);
        const { run } = await signUp(api);

        await act(async () => {
            await run();
        });

        expect(api.callsTo('POST', SIGN_UP)[0]?.body).toEqual({
            name: 'Ace Fan',
            username: 'ace',
            email: 'ace@example.com',
            password: PASSWORD,
        });
    });

    it('signs the user in and drops the previous private predictions', async () => {
        const api = mockApi()
            .on('POST', CHECK, AVAILABLE)
            .on('POST', SIGN_UP, SUCCESS);
        const { run, queryClient } = await signUp(api);
        queryClient.setQueryData(['prediction', 'profile', 'me'], {
            old: true,
        });

        let user: unknown;
        await act(async () => {
            user = await run();
        });

        expect(queryClient.getQueryData(userQueryKeys.me())).toBe(user);
        expect(user).not.toHaveProperty('token');
        expect(
            queryClient.getQueryData(['prediction', 'profile', 'me']),
        ).toBeUndefined();
    });

    it('maps a taken e-mail to the e-mail field', async () => {
        const api = mockApi()
            .on('POST', CHECK, AVAILABLE)
            .on('POST', SIGN_UP, {
                status: 422,
                json: {
                    code: 'USER_ALREADY_EXISTS',
                    message: 'User already exists',
                },
            });
        const { run } = await signUp(api);

        await act(async () => {
            await expect(run()).rejects.toMatchObject({
                field: 'email',
                emailTaken: true,
            });
        });
    });

    it('never shows the server text for a 5xx', async () => {
        const api = mockApi()
            .on('POST', CHECK, AVAILABLE)
            .on('POST', SIGN_UP, {
                status: 500,
                json: { message: 'database exploded at host db-3' },
            });
        const { run } = await signUp(api);

        await act(async () => {
            await expect(run()).rejects.toThrow(FAILED);
        });
    });
});
