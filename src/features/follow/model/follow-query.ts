import { queryOptions } from '@tanstack/react-query';

import { followKeys } from './query-keys';
import { loadFollowState } from './sync-pending-follows';

export function followQuery(userId: string) {
    return queryOptions({
        queryKey: followKeys.user(userId),
        queryFn: () => loadFollowState(userId),
        staleTime: Number.POSITIVE_INFINITY,
        networkMode: 'always',
        refetchOnReconnect: 'always',
        meta: { persist: false },
    });
}
