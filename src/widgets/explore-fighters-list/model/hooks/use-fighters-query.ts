import { infiniteQueryOptions, useInfiniteQuery } from '@tanstack/react-query';

import { getFighters } from '@/entities/fighter';

import { unwrap } from '@/shared/api/unwrap';
import { useIsOnline } from '@/shared/hooks/use-is-online';
import { requireOnline } from '@/shared/lib/offline/require-online';

import { FIGHTERS_QUERY_KEY, PAGE_SIZE } from '../../config/explore-fighters-config';

const fightersQuery = infiniteQueryOptions({
    queryKey: FIGHTERS_QUERY_KEY,
    initialPageParam: 0,
    queryFn: async ({ pageParam }) => {
        const page = unwrap(
            await getFighters({ limit: PAGE_SIZE, offset: pageParam }),
            "We couldn't load fighters. Try again.",
        );
        return { fighters: page.fighters, total: page.fightersCount };
    },
    getNextPageParam: (lastPage, allPages) => {
        const loaded = allPages.reduce((sum, page) => sum + page.fighters.length, 0);
        if (lastPage.fighters.length === 0) {
            return undefined;
        }
        return loaded >= lastPage.total ? undefined : loaded;
    },
});

export function useFightersQuery() {
    const online = useIsOnline();
    const query = useInfiniteQuery(fightersQuery);

    const loaded = query.data?.pages.flatMap(page => page.fighters) ?? [];
    const fighters = [...new Map(loaded.map(fighter => [fighter.slug, fighter])).values()];
    const waitsOffline = query.isPending && query.fetchStatus === 'paused';
    const offline = fighters.length === 0 && (waitsOffline || (query.error !== null && !online));

    return {
        fighters,
        total: query.data?.pages[0]?.total ?? null,
        isLoading: query.isLoading,
        offline,
        failed: fighters.length === 0 && !offline && query.error !== null,
        hasNextPage: query.hasNextPage,
        isFetchingNextPage: query.isFetchingNextPage,
        fetchNextPage: query.fetchNextPage,
        refetch: query.refetch,
        retry: () => {
            if (requireOnline()) {
                void query.refetch();
            }
        },
    };
}
