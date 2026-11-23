import { useMutation, useQueryClient } from '@tanstack/react-query';

import { predictionQueryKeys } from '@/entities/prediction';
import { userQueryKeys } from '@/entities/user';

import { authClient } from '@/shared/lib/session/auth-client';
import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';
import type { SessionUser } from '@/shared/lib/session/auth-types';

import {
    isEmailIdentifier,
    type SignInFormData,
} from '../schemas/sign-in-form.schema';

const SIGN_IN_FAILED_MESSAGE = 'Failed to sign in. Please try again.';

function signInRequest({ identifier, password }: SignInFormData) {
    return isEmailIdentifier(identifier)
        ? authClient.signIn.email({ email: identifier, password })
        : authClient.signIn.username({ username: identifier, password });
}

export function useSignInMutation() {
    const queryClient = useQueryClient();

    return useMutation<SessionUser, Error, { data: SignInFormData }>({
        // The form shows the message under its fields.
        meta: { silentError: true },
        mutationFn: async ({ data }) => {
            // A request that got no answer rejects with the runtime's own
            // text; the user reads the form's fallback instead.
            const result = await signInRequest(data).catch(() => {
                throw new Error(SIGN_IN_FAILED_MESSAGE);
            });

            if (result.error) {
                throw new Error(
                    getAuthErrorMessage(result.error, SIGN_IN_FAILED_MESSAGE),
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
