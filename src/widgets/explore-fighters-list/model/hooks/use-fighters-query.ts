import { useInfiniteQuery } from '@tanstack/react-query';

import { getFighters } from '@/entities/fighter';

import { unwrap } from '@/shared/api/unwrap';

import {
    FIGHTERS_QUERY_KEY,
    PAGE_SIZE,
} from '../../config/explore-fighters-config';

export function useFightersQuery() {
    const query = useInfiniteQuery({
        queryKey: FIGHTERS_QUERY_KEY,
        initialPageParam: 0,
        queryFn: async ({ pageParam }) => {
            const page = unwrap(
                await getFighters({ limit: PAGE_SIZE, offset: pageParam }),
                'Failed to fetch fighters',
            );
            return { fighters: page.fighters, total: page.fightersCount };
        },
        getNextPageParam: (lastPage, allPages) => {
            const loaded = allPages.reduce(
                (sum, page) => sum + page.fighters.length,
                0,
            );
            if (lastPage.fighters.length === 0) return undefined;
            return loaded >= lastPage.total ? undefined : loaded;
        },
    });

    return {
        fighters: query.data?.pages.flatMap(page => page.fighters) ?? [],
        total: query.data?.pages[0]?.total ?? null,
        isLoading: query.isLoading,
        error: query.error,
        waitsOffline: query.isPending && query.fetchStatus === 'paused',
        hasNextPage: query.hasNextPage,
        isFetchingNextPage: query.isFetchingNextPage,
        fetchNextPage: query.fetchNextPage,
        refetch: query.refetch,
    };
}
