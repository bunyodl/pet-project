import { useMutation, useQueryClient } from '@tanstack/react-query';

import { predictionQueryKeys } from '@/entities/prediction';

import { track } from '@/shared/lib/analytics/analytics';
import type { SessionUser } from '@/shared/lib/session/auth-types';
import { userQueryKeys } from '@/shared/lib/user-query-keys';
import { showToast } from '@/shared/ui/show-toast';

import { signInWithApple } from '../../api/apple-auth.api';
import { isAppleAvailable, requestAppleCredential } from '../../api/apple-native';
import { APPLE_FAILED_MESSAGE, APPLE_UNAVAILABLE_MESSAGE } from '../../config/apple-messages';

async function signIn(): Promise<SessionUser | 'cancelled'> {
    if (!(await isAppleAvailable())) {
        throw new Error(APPLE_UNAVAILABLE_MESSAGE);
    }
    const credential = await requestAppleCredential().catch(() => {
        throw new Error(APPLE_FAILED_MESSAGE);
    });
    if (credential === 'cancelled') {
        return credential;
    }
    return signInWithApple(credential);
}

export function useAppleSignInMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: signIn,
        onSuccess: user => {
            if (user === 'cancelled') {
                return;
            }
            queryClient.removeQueries({ queryKey: predictionQueryKeys.all });
            queryClient.setQueryData(userQueryKeys.me(), user);
            track('sign_in', { method: 'apple' });
        },
        onError: error => showToast({ message: error.message, tone: 'loss' }),
    });
}
