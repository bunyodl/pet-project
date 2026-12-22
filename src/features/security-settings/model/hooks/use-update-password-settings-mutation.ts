import { useMutation, useQueryClient } from '@tanstack/react-query';

import { PASSWORD_FAILED_MESSAGE } from '@/features/security-settings/config/security-messages';
import {
    WRONG_PASSWORD_CODE,
    WrongPasswordError,
} from '@/features/security-settings/lib/wrong-password-error';
import { securityQueryKeys } from '@/features/security-settings/model/query-keys';

import { authClient } from '@/shared/lib/session/auth-client';
import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

export interface UpdatePasswordSettingsPayload {
    currentPassword: string;
    newPassword: string;
}

export function useUpdatePasswordSettingsMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        meta: { silentError: true },
        mutationFn: async (payload: UpdatePasswordSettingsPayload) => {
            let result: Awaited<ReturnType<typeof authClient.changePassword>>;
            try {
                result = await authClient.changePassword({
                    ...payload,
                    revokeOtherSessions: true,
                });
            } catch {
                throw new Error(PASSWORD_FAILED_MESSAGE);
            }

            if (result.error) {
                const message = getAuthErrorMessage(
                    result.error,
                    PASSWORD_FAILED_MESSAGE,
                );
                throw result.error.code === WRONG_PASSWORD_CODE
                    ? new WrongPasswordError(message)
                    : new Error(message);
            }

            return result.data.user;
        },
        onSuccess: user => {
            if (user.username) {
                queryClient.setQueryData(userQueryKeys.me(), user);
            } else {
                void queryClient.invalidateQueries({
                    queryKey: userQueryKeys.me(),
                });
            }
            void queryClient.invalidateQueries({
                queryKey: securityQueryKeys.sessions(),
            });
        },
    });
}
