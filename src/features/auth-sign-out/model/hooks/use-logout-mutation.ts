import { useMutation, useQueryClient } from '@tanstack/react-query';

import { reportError } from '@/shared/lib/error-reporter';
import {
    authClient,
    getAuthErrorMessage,
} from '@/shared/lib/session/auth-client';
import { clearPrivateData } from '@/shared/lib/session/clear-private-data';

const SIGN_OUT_FAILED = 'Failed to sign out';

export function useLogoutMutation() {
    const queryClient = useQueryClient();

    return useMutation<void, Error, void>({
        mutationFn: async () => {
            const { error } = await authClient.signOut().catch(() => {
                throw new Error(SIGN_OUT_FAILED);
            });
            if (error) {
                throw new Error(getAuthErrorMessage(error, SIGN_OUT_FAILED));
            }
        },
        onSuccess: async () => {
            try {
                await clearPrivateData(queryClient);
            } catch (error) {
                reportError(error, { source: 'sign-out' });
            }
        },
    });
}
