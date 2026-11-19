import { getFighters } from '@/entities/fighter';

import { useInfiniteEntityQuery } from '@/shared/hooks/use-infinite-entity-query';
import type { FloatingSelectOption } from '@/shared/ui/floating-label-select';
import { isErrorResponse } from '@/shared/utils/is-error-response';

interface UseInfiniteContactFightersOptions {
    /** Search query for fighter name */
    searchQuery: string;
    /** Whether the query should execute */
    enabled?: boolean;
    /** Number of items to fetch on first page */
    initialPageSize?: number;
    /** Number of items to fetch on subsequent pages */
    pageSize?: number;
}

interface UseInfiniteContactFightersResult {
    /** Flattened array of all fetched fighters as FloatingSelectOption */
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

export function useInfiniteContactFighters({
    searchQuery,
    enabled = true,
    initialPageSize = 10,
    pageSize = 10,
}: UseInfiniteContactFightersOptions): UseInfiniteContactFightersResult {
    const trimmedQuery = searchQuery.trim();

    const result = useInfiniteEntityQuery<
        FloatingSelectOption,
        { name: string; nickname: string }
    >({
        queryKey: ['contact-fighters', 'infinite', trimmedQuery],
        queryFn: async ({ limit, offset, name, nickname }) => {
            const response = await getFighters({
                ...(name && { name, nickname }),
                limit,
                offset,
            });

            if (isErrorResponse(response)) {
                throw new Error(response.message || 'Failed to fetch fighters');
            }

            const options: FloatingSelectOption[] = response.data.fighters.map(
                fighter => ({
                    value: fighter.id,
                    label: fighter.fullName,
                    description: fighter.nickname ?? undefined,
                    imageURI: fighter.profilePicURI ?? undefined,
                    href: fighter.slug
                        ? `/fighters/${fighter.slug}`
                        : undefined,
                }),
            );

            return {
                data: options,
                totalCount: response.data.fightersCount,
            };
        },
        params: { name: trimmedQuery, nickname: trimmedQuery },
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
