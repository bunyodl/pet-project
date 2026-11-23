import { useMutation, useQueryClient } from '@tanstack/react-query';

import { authRequest } from '@/shared/lib/session/auth-request';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

import { runGoogleAuthCall } from '../../lib/google-auth-errors';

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
