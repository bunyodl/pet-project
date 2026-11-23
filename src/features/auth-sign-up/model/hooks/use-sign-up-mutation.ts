import { useMutation, useQueryClient } from '@tanstack/react-query';

import { predictionQueryKeys } from '@/entities/prediction';
import { userQueryKeys } from '@/entities/user';

import { authClient } from '@/shared/lib/session/auth-client';
import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';
import type { SessionUser } from '@/shared/lib/session/auth-types';

import type { SignUpFormData } from '../schemas/sign-up-form.schema';

const SIGN_UP_FAILED_MESSAGE = 'Failed to sign up. Please try again.';

export function useSignUpMutation() {
    const queryClient = useQueryClient();

    return useMutation<SessionUser, Error, { data: SignUpFormData }>({
        // The form shows the message under its fields.
        meta: { silentError: true },
        mutationFn: async ({ data }) => {
            // `name` is the display name, kept apart from the username; sending
            // the username is OK. `confirmPassword` never leaves the form.
            // A request that got no answer rejects with the runtime's own
            // text; the user reads the form's fallback instead.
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
            // Drop any prior user's private predictions before seeding the
            // new session.
            queryClient.removeQueries({ queryKey: predictionQueryKeys.all });
            queryClient.setQueryData(userQueryKeys.me(), user);
        },
    });
}
