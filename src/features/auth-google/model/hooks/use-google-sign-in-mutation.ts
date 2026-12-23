import { useMutation, useQueryClient } from '@tanstack/react-query';

import { predictionQueryKeys } from '@/entities/prediction';

import type { SessionUser } from '@/shared/lib/session/auth-types';
import { userQueryKeys } from '@/shared/lib/user-query-keys';
import { showToast } from '@/shared/ui/show-toast';

import { signInWithGoogleIdToken } from '../../api/google-auth.api';
import { getGoogleFallbackMessage } from '../../lib/google-auth-errors';
import { runGoogleIdTokenFlow } from '../../lib/run-google-id-token-flow';

async function signInWithGoogle(): Promise<SessionUser | 'cancelled'> {
    const data = await runGoogleIdTokenFlow('signIn', signInWithGoogleIdToken);
    if (data === 'cancelled') {
        return data;
    }
    if (!data.user) {
        throw new Error(getGoogleFallbackMessage('signIn'));
    }
    return data.user;
}

export function useGoogleSignInMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: signInWithGoogle,
        onSuccess: user => {
            if (user === 'cancelled') {
                return;
            }
            queryClient.removeQueries({ queryKey: predictionQueryKeys.all });
            queryClient.setQueryData(userQueryKeys.me(), user);
        },
        onError: error => showToast({ message: error.message, tone: 'loss' }),
    });
}
