import { infiniteQueryOptions, useInfiniteQuery } from '@tanstack/react-query';

import { getOrganizations } from '@/entities/organization';

import { unwrap } from '@/shared/api/unwrap';
import { useIsOnline } from '@/shared/hooks/use-is-online';
import { requireOnline } from '@/shared/lib/offline/require-online';

import { ORGANIZATIONS_QUERY_KEY, PAGE_SIZE } from '../../config/explore-organizations-config';

const organizationsQuery = infiniteQueryOptions({
    queryKey: ORGANIZATIONS_QUERY_KEY,
    initialPageParam: 0,
    queryFn: async ({ pageParam }) => {
        const page = unwrap(
            await getOrganizations({ limit: PAGE_SIZE, offset: pageParam }),
            "We couldn't load organizations. Try again.",
        );
        return {
            organizations: page.organizations,
            total: page.organizationsCount,
        };
    },
    getNextPageParam: (lastPage, allPages) => {
        const loaded = allPages.reduce((sum, page) => sum + page.organizations.length, 0);
        if (lastPage.organizations.length === 0) {
            return undefined;
        }
        return loaded >= lastPage.total ? undefined : loaded;
    },
});

export function useOrganizationsQuery() {
    const online = useIsOnline();
    const query = useInfiniteQuery(organizationsQuery);

    const loaded = query.data?.pages.flatMap(page => page.organizations) ?? [];
    const organizations = [
        ...new Map(loaded.map(organization => [organization.slug, organization])).values(),
    ];
    const waitsOffline = query.isPending && query.fetchStatus === 'paused';
    const offline =
        organizations.length === 0 && (waitsOffline || (query.error !== null && !online));

    return {
        organizations,
        total: query.data?.pages[0]?.total ?? null,
        isLoading: query.isLoading,
        offline,
        failed: organizations.length === 0 && !offline && query.error !== null,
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
