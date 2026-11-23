import { useMutation, useQueryClient } from '@tanstack/react-query';

import { predictionQueryKeys } from '@/entities/prediction';

import { authClient } from '@/shared/lib/session/auth-client';
import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';
import type { SessionUser } from '@/shared/lib/session/auth-types';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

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
        meta: { silentError: true },
        mutationFn: async ({ data }) => {
            // A request with no answer rejects with a TypeError, not a message.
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
            queryClient.removeQueries({ queryKey: predictionQueryKeys.all });
            queryClient.setQueryData(userQueryKeys.me(), user);
        },
    });
}
