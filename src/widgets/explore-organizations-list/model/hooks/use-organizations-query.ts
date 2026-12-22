import { useInfiniteQuery } from '@tanstack/react-query';

import { getOrganizations } from '@/entities/organization';

import { unwrap } from '@/shared/api/unwrap';

import {
    ORGANIZATIONS_QUERY_KEY,
    PAGE_SIZE,
} from '../../config/explore-organizations-config';

export function useOrganizationsQuery() {
    const query = useInfiniteQuery({
        queryKey: ORGANIZATIONS_QUERY_KEY,
        initialPageParam: 0,
        queryFn: async ({ pageParam }) => {
            const page = unwrap(
                await getOrganizations({ limit: PAGE_SIZE, offset: pageParam }),
                'Failed to fetch organizations',
            );
            return {
                organizations: page.organizations,
                total: page.organizationsCount,
            };
        },
        getNextPageParam: (lastPage, allPages) => {
            const loaded = allPages.reduce(
                (sum, page) => sum + page.organizations.length,
                0,
            );
            if (lastPage.organizations.length === 0) return undefined;
            return loaded >= lastPage.total ? undefined : loaded;
        },
    });

    return {
        organizations:
            query.data?.pages.flatMap(page => page.organizations) ?? [],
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
