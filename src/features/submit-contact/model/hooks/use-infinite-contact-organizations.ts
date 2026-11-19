import { getOrganizations } from '@/entities/organization';

import { useInfiniteEntityQuery } from '@/shared/hooks/use-infinite-entity-query';
import type { FloatingSelectOption } from '@/shared/ui/floating-label-select';
import { isErrorResponse } from '@/shared/utils/is-error-response';

interface UseInfiniteContactOrganizationsOptions {
    /** Search query for organization name */
    searchQuery: string;
    /** Whether the query should execute */
    enabled?: boolean;
    /** Number of items to fetch on first page */
    initialPageSize?: number;
    /** Number of items to fetch on subsequent pages */
    pageSize?: number;
}

interface UseInfiniteContactOrganizationsResult {
    /** Flattened array of all fetched organizations as FloatingSelectOption */
    options: FloatingSelectOption[];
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

export function useInfiniteContactOrganizations({
    searchQuery,
    enabled = true,
    initialPageSize = 10,
    pageSize = 10,
}: UseInfiniteContactOrganizationsOptions): UseInfiniteContactOrganizationsResult {
    const trimmedQuery = searchQuery.trim();

    const result = useInfiniteEntityQuery<
        FloatingSelectOption,
        { name: string; alias: string }
    >({
        queryKey: ['contact-organizations', 'infinite', trimmedQuery],
        queryFn: async ({ limit, offset, name, alias }) => {
            const response = await getOrganizations({
                ...(name && { name, alias }),
                limit,
                offset,
            });

            if (isErrorResponse(response)) {
                throw new Error(
                    response.message || 'Failed to fetch organizations',
                );
            }

            const options: FloatingSelectOption[] =
                response.data.organizations.map(org => ({
                    value: org.id,
                    label: org.fullName,
                    description: org.alias,
                    imageURI: org.logoURI ?? undefined,
                    href: org.slug ? `/organizations/${org.slug}` : undefined,
                }));

            return {
                data: options,
                totalCount: response.data.organizationsCount,
            };
        },
        params: { name: trimmedQuery, alias: trimmedQuery },
        enabled,
        initialPageSize,
        pageSize,
        // Picker searches stay off the phone.
        meta: { persist: false },
    });

    return {
        options: result.data,
        isLoading: result.isLoading,
        isFetchingNextPage: result.isFetchingNextPage,
        hasNextPage: result.hasNextPage,
        fetchNextPage: result.fetchNextPage,
        error: result.error,
        isFetching: result.isFetching,
    };
}
