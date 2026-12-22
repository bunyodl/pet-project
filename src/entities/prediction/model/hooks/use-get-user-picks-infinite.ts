import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import { useInfiniteEntityQuery } from '@/shared/hooks/use-infinite-entity-query';

import { getUserPicks } from '../../api/get-user-picks.api';
import type { UserPicksStatus } from '../../config/picks-tabs.config';
import type { UserPicksEvent } from '../../types/user-picks-event.type';
import { predictionQueryKeys } from '../query-keys';

interface UseGetUserPicksInfiniteOptions {
    enabled?: boolean;
    initialPageSize?: number;
    pageSize?: number;
}

interface UseGetUserPicksInfiniteResult {
    data: UserPicksEvent[];
    isLoading: boolean;
    isFetchingNextPage: boolean;
    hasNextPage: boolean;
    fetchNextPage: () => void;
    error: Error | null;
    isFetching: boolean;
}

export function useGetUserPicksInfinite(
    status: UserPicksStatus,
    {
        enabled = true,
        initialPageSize,
        pageSize,
    }: UseGetUserPicksInfiniteOptions = {},
): UseGetUserPicksInfiniteResult {
    const { data: currentUser } = useGetCurrentUser();

    return useInfiniteEntityQuery<UserPicksEvent, { status: UserPicksStatus }>({
        queryKey: predictionQueryKeys.picksInfinite(status),
        queryFn: async ({ limit, offset, status: picksStatus }) => {
            const response = await getUserPicks({
                status: picksStatus,
                limit,
                offset,
            });

            return {
                data: response.events,
                totalCount: response.eventsCount,
            };
        },
        params: { status },
        enabled: enabled && Boolean(currentUser),
        initialPageSize,
        pageSize,
    });
}
