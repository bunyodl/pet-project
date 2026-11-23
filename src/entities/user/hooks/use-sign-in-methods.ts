import { useQuery } from '@tanstack/react-query';

import { authClient } from '@/shared/lib/session/auth-client';
import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';

import { userQueryKeys } from '../model/query-keys';

/**
 * How the signed-in user can sign in: with a password (Better Auth's
 * `credential` account) and with Google (the `google` account, whose record
 * `id` is what unlinking takes). Account data stays out of the saved cache.
 */
export function useSignInMethods() {
    return useQuery({
        queryKey: userQueryKeys.accounts(),
        queryFn: async () => {
            const { data, error } = await authClient.listAccounts();
            if (error) {
                throw new Error(
                    getAuthErrorMessage(
                        error,
                        'Failed to load connected accounts.',
                    ),
                );
            }
            return data;
        },
        select: accounts => ({
            hasPassword: accounts.some(
                account => account.providerId === 'credential',
            ),
            google: accounts.find(account => account.providerId === 'google'),
        }),
        meta: { persist: false },
    });
}
