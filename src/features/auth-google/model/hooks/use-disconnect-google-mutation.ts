import { useMutation, useQueryClient } from '@tanstack/react-query';

import { userQueryKeys } from '@/entities/user';

import { authRequest } from '@/shared/lib/session/auth-request';

import { runGoogleAuthCall } from '../../lib/google-auth-errors';

/** `accountId` is the Google account's record `id`, not the provider name. */
export function useDisconnectGoogleMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (accountId: string) =>
            runGoogleAuthCall('disconnect', () =>
                authRequest('/unlink-account', {
                    method: 'POST',
                    body: { accountId },
                }),
            ),
        onSuccess: () =>
            queryClient.invalidateQueries({
                queryKey: userQueryKeys.accounts(),
            }),
    });
}
