import { useMutation, useQueryClient } from '@tanstack/react-query';

import { predictionQueryKeys } from '@/entities/prediction';

import { track } from '@/shared/lib/analytics/analytics';
import { authClient } from '@/shared/lib/session/auth-client';
import type { SessionUser } from '@/shared/lib/session/auth-types';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

import { sendVerificationEmail } from '../../api/send-verification-email';
import { findFreeUsername } from '../../lib/find-free-username';
import { SIGN_UP_FAILED_MESSAGE, SignUpError, toSignUpError } from '../../lib/sign-up-error';
import type { SignUpFormData } from '../schemas/sign-up-form.schema';

async function isUsernameAvailable(username: string): Promise<boolean> {
    const { data, error } = await authClient.isUsernameAvailable({ username });
    if (error) {
        throw new SignUpError(SIGN_UP_FAILED_MESSAGE);
    }
    return data.available;
}

export function useSignUpMutation() {
    const queryClient = useQueryClient();

    return useMutation<SessionUser, SignUpError, { data: SignUpFormData }>({
        meta: { silentError: true },
        mutationFn: async ({ data }) => {
            const username = await findFreeUsername(data.email, isUsernameAvailable).catch(
                () => null,
            );
            if (!username) {
                throw new SignUpError(SIGN_UP_FAILED_MESSAGE);
            }

            const result = await authClient.signUp
                .email({
                    name: data.name.trim(),
                    username,
                    email: data.email,
                    password: data.password,
                })
                .catch(() => {
                    throw new SignUpError(SIGN_UP_FAILED_MESSAGE);
                });

            if (result.error) {
                throw toSignUpError(result.error);
            }

            return result.data.user;
        },
        onSuccess: (user, { data }) => {
            queryClient.removeQueries({ queryKey: predictionQueryKeys.all });
            queryClient.setQueryData(userQueryKeys.me(), user);
            track('sign_up', {});
            void sendVerificationEmail(data.email).catch(() => undefined);
        },
    });
}
