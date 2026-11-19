import { getEvents } from '@/entities/event';

import { useInfiniteEntityQuery } from '@/shared/hooks/use-infinite-entity-query';
import type { FloatingSelectOption } from '@/shared/ui/floating-label-select';
import { isErrorResponse } from '@/shared/utils/is-error-response';

interface UseInfiniteContactEventsOptions {
    /** Search query for event name */
    searchQuery: string;
    /** Whether the query should execute */
    enabled?: boolean;
    /** Number of items to fetch on first page */
    initialPageSize?: number;
    /** Number of items to fetch on subsequent pages */
    pageSize?: number;
}

interface UseInfiniteContactEventsResult {
    /** Flattened array of all fetched events as FloatingSelectOption */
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

export function useInfiniteContactEvents({
    searchQuery,
    enabled = true,
    initialPageSize = 10,
    pageSize = 10,
}: UseInfiniteContactEventsOptions): UseInfiniteContactEventsResult {
    const trimmedQuery = searchQuery.trim();

    const result = useInfiniteEntityQuery<
        FloatingSelectOption,
        {
            fullName: string;
            name: string;
            title: string;
            organization: string;
        }
    >({
        queryKey: ['contact-events', 'infinite', trimmedQuery],
        queryFn: async ({
            limit,
            offset,
            fullName,
            name,
            title,
            organization,
        }) => {
            const response = await getEvents({
                ...(fullName && { fullName, name, title, organization }),
                limit,
                offset,
            });

            if (isErrorResponse(response)) {
                throw new Error(response.message || 'Failed to fetch events');
            }

            const options: FloatingSelectOption[] = response.data.events.map(
                event => ({
                    value: event.id,
                    label: event.fullName,
                    description: event.organizationName,
                    imageURI: event.posterURI ?? event.bannerURI ?? undefined,
                    href: event.slug ? `/events/${event.slug}` : undefined,
                }),
            );

            return {
                data: options,
                totalCount: response.data.eventCount,
            };
        },
        params: {
            fullName: trimmedQuery,
            name: trimmedQuery,
            title: trimmedQuery,
            organization: trimmedQuery,
        },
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
