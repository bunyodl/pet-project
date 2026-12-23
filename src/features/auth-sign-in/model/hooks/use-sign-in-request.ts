import { useMutation, useQueryClient } from '@tanstack/react-query';

import { predictionQueryKeys } from '@/entities/prediction';

import { track } from '@/shared/lib/analytics/analytics';
import { reportError } from '@/shared/lib/error-reporter';
import { authClient } from '@/shared/lib/session/auth-client';
import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';
import { currentAuthScreen, endAbandonedSession } from '@/shared/lib/session/auth-request';
import type { SessionUser } from '@/shared/lib/session/auth-types';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

import { isEmailIdentifier, type SignInFormData } from '../schemas/sign-in-form.schema';

const SIGN_IN_FAILED_MESSAGE = "We couldn't sign you in. Try again.";
const WRONG_CREDENTIALS_MESSAGE =
    "That email and password don't match. Try again or reset your password.";

function signInRequest({ identifier, password }: SignInFormData) {
    return isEmailIdentifier(identifier)
        ? authClient.signIn.email({ email: identifier, password })
        : authClient.signIn.username({ username: identifier, password });
}

async function sendSignIn({ data }: { data: SignInFormData }): Promise<SessionUser> {
    const result = await signInRequest(data).catch(() => {
        throw new Error(SIGN_IN_FAILED_MESSAGE);
    });

    if (result.error) {
        throw new Error(
            result.error.status === 401
                ? WRONG_CREDENTIALS_MESSAGE
                : getAuthErrorMessage(result.error, SIGN_IN_FAILED_MESSAGE),
        );
    }

    return result.data.user;
}

export function useSignInRequest() {
    const queryClient = useQueryClient();

    return useMutation({
        meta: { silentError: true },
        mutationFn: sendSignIn,
        onMutate: currentAuthScreen,
        onSuccess: (user, _variables, screen) => {
            if (screen.left) {
                void endAbandonedSession().catch(error =>
                    reportError(error, { source: 'sign-in-abandoned' }),
                );
                return;
            }
            queryClient.removeQueries({ queryKey: predictionQueryKeys.all });
            queryClient.setQueryData(userQueryKeys.me(), user);
            track('sign_in', { method: 'email' });
        },
    });
}
