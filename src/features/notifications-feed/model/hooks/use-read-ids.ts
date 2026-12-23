import { useQuery, useQueryClient } from '@tanstack/react-query';

import { notificationsFeedKeys } from '../query-keys';
import { readReadIds, writeReadIds } from '../read-ids-storage';

const NO_IDS: string[] = [];

export function useReadIds(scope: string | null) {
    const queryClient = useQueryClient();
    const queryKey = notificationsFeedKeys.readIds(scope ?? '');
    const queryFn = () => (scope === null ? NO_IDS : readReadIds(scope));
    const { data } = useQuery({
        queryKey,
        queryFn,
        enabled: scope !== null,
        placeholderData: NO_IDS,
        staleTime: Number.POSITIVE_INFINITY,
        networkMode: 'always',
        meta: { persist: false },
    });

    async function markRead(ids: string[]) {
        if (scope === null || ids.length === 0) {
            return;
        }
        const current = await queryClient.ensureQueryData({
            queryKey,
            queryFn,
        });
        const next = [...new Set([...current, ...ids])];
        queryClient.setQueryData(queryKey, next);
        await writeReadIds(scope, next);
    }

    return { readIds: data ?? NO_IDS, markRead };
}
