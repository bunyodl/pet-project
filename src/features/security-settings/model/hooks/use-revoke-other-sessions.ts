import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRef } from 'react';

import { revokeOtherSessions } from '@/features/security-settings/api/revoke-other-sessions';
import { REVOKE_OTHERS_FAILED_MESSAGE } from '@/features/security-settings/config/security-messages';
import { failureMessage } from '@/features/security-settings/lib/failure-message';
import { securityQueryKeys } from '@/features/security-settings/model/query-keys';

export function useRevokeOtherSessions() {
    const queryClient = useQueryClient();
    const sending = useRef(false);
    const mutation = useMutation({
        mutationFn: async () => {
            const message = failureMessage(
                await revokeOtherSessions().catch(() => null),
                REVOKE_OTHERS_FAILED_MESSAGE,
            );
            if (message) {
                throw new Error(message);
            }
        },
        onSettled: async () => {
            sending.current = false;
            await queryClient.invalidateQueries({
                queryKey: securityQueryKeys.sessions(),
            });
        },
    });

    const revokeOthers = () => {
        if (sending.current) {
            return;
        }
        sending.current = true;
        mutation.mutate();
    };

    return { revokeOthers, isPending: mutation.isPending };
}
