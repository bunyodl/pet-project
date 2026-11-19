import { useGetCurrentUser } from '@/entities/user';

import { useInfiniteEntityQuery } from '@/shared/hooks/use-infinite-entity-query';

import { getUserPicks } from '../../api/get-user-picks.api';
import type { UserPicksStatus } from '../../config/picks-tabs.config';
import { predictionQueryKeys } from '../query-keys';
import type { UserPicksEvent } from '../types/user-picks-event.type';

interface UseGetUserPicksInfiniteOptions {
    /** Whether the query should execute */
    enabled?: boolean;
    /** Number of items to fetch on first page */
    initialPageSize?: number;
    /** Number of items to fetch on subsequent pages */
    pageSize?: number;
}

interface UseGetUserPicksInfiniteResult {
    /** Flattened array of all fetched pick events */
    data: UserPicksEvent[];
    /** Whether the initial fetch is loading */
    isLoading: boolean;
    /** Whether fetching next page */
    isFetchingNextPage: boolean;
    /** Whether there are more pages to fetch */
    hasNextPage: boolean;
    /** Function to fetch next page */
    fetchNextPage: () => void;
    /** Any error that occurred */
    error: Error | null;
    /** Whether the query is currently fetching (initial or next page) */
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
