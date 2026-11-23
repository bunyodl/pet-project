import { useMutation, useQueryClient } from '@tanstack/react-query';

import { reportError } from '@/shared/lib/error-reporter';
import { authClient } from '@/shared/lib/session/auth-client';
import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';
import { clearPrivateData } from '@/shared/lib/session/clear-private-data';

const SIGN_OUT_FAILED = 'Failed to sign out';

export function useLogoutMutation() {
    const queryClient = useQueryClient();

    return useMutation<void, Error, void>({
        mutationFn: async () => {
            // A network failure rejects, with a message the user can't use.
            const { error } = await authClient.signOut().catch(() => {
                throw new Error(SIGN_OUT_FAILED);
            });
            if (error) {
                throw new Error(getAuthErrorMessage(error, SIGN_OUT_FAILED));
            }
        },
        onSuccess: async () => {
            // The session is over by now: a failing disk write must not read
            // as a failed sign-out.
            try {
                await clearPrivateData(queryClient);
            } catch (error) {
                reportError(error, { source: 'sign-out' });
            }
        },
    });
}
