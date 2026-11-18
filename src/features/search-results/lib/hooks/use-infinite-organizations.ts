import {
    getOrganizations,
    organizationQueryKeys,
} from '@/entities/organization';

import {
    type UseInfiniteEntityQueryResult,
    useInfiniteEntityQuery,
} from '@/shared/hooks/use-infinite-entity-query';
import { initialsFormatter } from '@/shared/utils/initials-formatter';
import { isErrorResponse } from '@/shared/utils/is-error-response';

import type { SearchResultEntity } from '../../model/types';

interface UseInfiniteOrganizationsOptions {
    /** Search query matched against organization name and alias */
    searchQuery: string;
    /** Whether the query should execute */
    enabled?: boolean;
    /** Number of items to fetch on first page */
    initialPageSize?: number;
    /** Number of items to fetch on subsequent pages */
    pageSize?: number;
}

export function useInfiniteOrganizations({
    searchQuery,
    enabled = true,
    initialPageSize,
    pageSize,
}: UseInfiniteOrganizationsOptions): UseInfiniteEntityQueryResult<SearchResultEntity> {
    const trimmedQuery = searchQuery.trim();
    const shouldSearch = trimmedQuery.length >= 2;

    return useInfiniteEntityQuery<
        SearchResultEntity,
        { name: string; alias: string }
    >({
        queryKey: organizationQueryKeys.search(trimmedQuery),
        queryFn: async ({ limit, offset, name, alias }) => {
            const response = await getOrganizations({
                name,
                alias,
                limit,
                offset,
            });

            if (isErrorResponse(response)) {
                throw new Error(
                    response.message || 'Failed to fetch organizations',
                );
            }

            const organizations: SearchResultEntity[] =
                response.data.organizations.map(org => ({
                    id: org.id,
                    slug: org.slug,
                    title: org.fullName,
                    subtitle: org.alias,
                    initials: initialsFormatter(org.fullName),
                    link: `/organizations/${org.slug}`,
                    imageUrl: org.logoURI ?? '',
                }));

            return {
                data: organizations,
                totalCount: response.data.organizationsCount,
            };
        },
        params: { name: trimmedQuery, alias: trimmedQuery },
        enabled: enabled && shouldSearch,
        initialPageSize,
        pageSize,
        // Search results are not saved on the phone (R71).
        meta: { persist: false },
    });
}
