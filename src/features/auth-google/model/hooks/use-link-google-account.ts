import { useMutation, useQueryClient } from '@tanstack/react-query';

import { getSessionCookie } from '@/shared/lib/session/session-store';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

import { linkGoogleIdToken } from '../../api/google-auth.api';
import { getGoogleFallbackMessage } from '../../lib/google-auth-errors';
import { runGoogleIdTokenFlow } from '../../lib/run-google-id-token-flow';

async function linkGoogle() {
    if (!(await getSessionCookie())) {
        throw new Error(getGoogleFallbackMessage('connect'));
    }
    return runGoogleIdTokenFlow('connect', linkGoogleIdToken);
}

export function useLinkGoogleAccount() {
    const queryClient = useQueryClient();

    return useMutation({
        meta: { silentError: true },
        mutationFn: linkGoogle,
        onSuccess: result => {
            if (result === 'cancelled') {
                return;
            }
            return queryClient.invalidateQueries({
                queryKey: userQueryKeys.accounts(),
            });
        },
    });
}
