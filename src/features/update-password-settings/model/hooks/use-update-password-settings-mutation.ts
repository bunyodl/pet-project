import { useMutation, useQueryClient } from '@tanstack/react-query';

import { userQueryKeys } from '@/entities/user';

import { authClient } from '@/shared/lib/session/auth-client';
import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';

const DEFAULT_ERROR_MESSAGE = 'Failed to update password. Please try again.';

export interface UpdatePasswordSettingsPayload {
    currentPassword: string;
    newPassword: string;
}

export function useUpdatePasswordSettingsMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        // The form shows the failure itself.
        meta: { silentError: true },
        mutationFn: async (payload: UpdatePasswordSettingsPayload) => {
            let result: Awaited<ReturnType<typeof authClient.changePassword>>;
            try {
                result = await authClient.changePassword({
                    ...payload,
                    revokeOtherSessions: true,
                });
            } catch {
                throw new Error(DEFAULT_ERROR_MESSAGE);
            }

            if (result.error) {
                throw new Error(
                    getAuthErrorMessage(result.error, DEFAULT_ERROR_MESSAGE),
                );
            }

            return result.data.user;
        },
        onSuccess: user => {
            // The answer's user can lack `username`: the session cache
            // needs it, so fetch the session again in that case.
            if (user.username) {
                queryClient.setQueryData(userQueryKeys.me(), user);
            } else {
                void queryClient.invalidateQueries({
                    queryKey: userQueryKeys.me(),
                });
            }
        },
    });
}
