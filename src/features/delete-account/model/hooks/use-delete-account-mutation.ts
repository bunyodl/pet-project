import { useMutation, useQueryClient } from '@tanstack/react-query';

import { deleteUser } from '@/features/delete-account/api/delete-user.api';
import { clearLocalUserData } from '@/features/delete-account/lib/clear-local-user-data';
import { DeleteAccountError } from '@/features/delete-account/lib/delete-account-error';

import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import { reportError } from '@/shared/lib/error-reporter';
import { clearPrivateData } from '@/shared/lib/session/clear-private-data';
import { endSession } from '@/shared/lib/session/session-store';

const DELETED_MESSAGE = 'User deleted';

export type DeleteOutcome = 'deleted' | 'confirmation-emailed';

export function useDeleteAccountMutation() {
    const queryClient = useQueryClient();
    const { data: user } = useGetCurrentUser();

    return useMutation<DeleteOutcome, Error, void>({
        mutationFn: async () => {
            const { data, error } = await deleteUser();
            if (error) {
                throw new DeleteAccountError(error.status);
            }
            return data.message === DELETED_MESSAGE ? 'deleted' : 'confirmation-emailed';
        },
        onSuccess: async outcome => {
            if (outcome !== 'deleted') {
                return;
            }
            const results = await Promise.allSettled([
                endSession(),
                user ? clearLocalUserData(user, queryClient) : undefined,
                clearPrivateData(queryClient),
            ]);
            for (const result of results) {
                if (result.status === 'rejected') {
                    reportError(result.reason, { source: 'delete-account' });
                }
            }
        },
        meta: { silentError: true },
    });
}
