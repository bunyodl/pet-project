import { useMutation, useQueryClient } from '@tanstack/react-query';

import { predictionQueryKeys } from '@/entities/prediction';

import { track } from '@/shared/lib/analytics/analytics';
import { reportError } from '@/shared/lib/error-reporter';
import { authClient } from '@/shared/lib/session/auth-client';
import { currentAuthScreen, endAbandonedSession } from '@/shared/lib/session/auth-request';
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

async function createAccount({ data }: { data: SignUpFormData }): Promise<SessionUser> {
    const username = await findFreeUsername(data.email, isUsernameAvailable).catch(() => null);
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
}

function sendVerificationInBackground(email: string): void {
    const report = (error: unknown) => reportError(error, { source: 'sign-up-verification-email' });
    void sendVerificationEmail(email).then(({ error }) => {
        if (error) {
            report(error);
        }
    }, report);
}

export function useSignUpMutation() {
    const queryClient = useQueryClient();

    return useMutation<
        SessionUser,
        SignUpError,
        { data: SignUpFormData },
        ReturnType<typeof currentAuthScreen>
    >({
        meta: { silentError: true },
        mutationFn: createAccount,
        onMutate: currentAuthScreen,
        onSuccess: (user, { data }, screen) => {
            track('sign_up', {});
            sendVerificationInBackground(data.email);
            if (screen.left) {
                void endAbandonedSession().catch(error =>
                    reportError(error, { source: 'sign-up-abandoned' }),
                );
                return;
            }
            queryClient.removeQueries({ queryKey: predictionQueryKeys.all });
            queryClient.setQueryData(userQueryKeys.me(), user);
        },
    });
}
