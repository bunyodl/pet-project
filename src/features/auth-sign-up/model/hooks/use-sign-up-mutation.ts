import { useMutation, useQueryClient } from '@tanstack/react-query';

import { predictionQueryKeys } from '@/entities/prediction';

import { authClient } from '@/shared/lib/session/auth-client';
import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';
import type { SessionUser } from '@/shared/lib/session/auth-types';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

import type { SignUpFormData } from '../schemas/sign-up-form.schema';

const SIGN_UP_FAILED_MESSAGE = 'Failed to sign up. Please try again.';

export function useSignUpMutation() {
    const queryClient = useQueryClient();

    return useMutation<SessionUser, Error, { data: SignUpFormData }>({
        meta: { silentError: true },
        mutationFn: async ({ data }) => {
            // A request with no answer rejects with a TypeError, not a message.
            const result = await authClient.signUp
                .email({
                    name: data.username,
                    username: data.username,
                    email: data.email,
                    password: data.password,
                })
                .catch(() => {
                    throw new Error(SIGN_UP_FAILED_MESSAGE);
                });

            if (result.error) {
                throw new Error(
                    getAuthErrorMessage(result.error, SIGN_UP_FAILED_MESSAGE),
                );
            }

            return result.data.user;
        },
        onSuccess: user => {
            queryClient.removeQueries({ queryKey: predictionQueryKeys.all });
            queryClient.setQueryData(userQueryKeys.me(), user);
        },
    });
}
