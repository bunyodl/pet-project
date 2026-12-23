import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRef } from 'react';

import type { SessionList } from '@/features/security-settings/api/contracts/security.contract';
import { revokeSession } from '@/features/security-settings/api/revoke-session';
import {
    REVOKE_FAILED_MESSAGE,
    SESSION_GONE_MESSAGE,
} from '@/features/security-settings/config/security-messages';
import { failureMessage } from '@/features/security-settings/lib/failure-message';
import { securityQueryKeys } from '@/features/security-settings/model/query-keys';

export function useRevokeSession() {
    const queryClient = useQueryClient();
    const sending = useRef(false);
    const mutation = useMutation({
        mutationFn: async (sessionId: string) => {
            const token = queryClient
                .getQueryData<SessionList>(securityQueryKeys.sessions())
                ?.sessions.find(session => session.id === sessionId)?.token;
            if (token === undefined) {
                throw new Error(SESSION_GONE_MESSAGE);
            }
            const message = failureMessage(
                await revokeSession(token).catch(() => null),
                REVOKE_FAILED_MESSAGE,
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

    const revoke = (sessionId: string) => {
        if (sending.current) {
            return;
        }
        sending.current = true;
        mutation.mutate(sessionId);
    };

    return { revoke, isPending: mutation.isPending };
}
