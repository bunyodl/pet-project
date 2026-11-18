import { eventQueryKeys, getEvents } from '@/entities/event';

import {
    type UseInfiniteEntityQueryResult,
    useInfiniteEntityQuery,
} from '@/shared/hooks/use-infinite-entity-query';
import { formatCompactDateTime } from '@/shared/utils/date-formatters';
import { initialsFormatter } from '@/shared/utils/initials-formatter';
import { isErrorResponse } from '@/shared/utils/is-error-response';

import type { SearchResultEntity } from '../../model/types';

interface UseInfiniteEventsOptions {
    /** Search query for event name */
    searchQuery: string;
    /** Whether the query should execute */
    enabled?: boolean;
    /** Number of items to fetch on first page */
    initialPageSize?: number;
    /** Number of items to fetch on subsequent pages */
    pageSize?: number;
}

export function useInfiniteEvents({
    searchQuery,
    enabled = true,
    initialPageSize,
    pageSize,
}: UseInfiniteEventsOptions): UseInfiniteEntityQueryResult<SearchResultEntity> {
    const trimmedQuery = searchQuery.trim();
    const shouldSearch = trimmedQuery.length >= 2;

    return useInfiniteEntityQuery<SearchResultEntity, { fullName: string }>({
        queryKey: eventQueryKeys.search(trimmedQuery),
        queryFn: async ({ limit, offset, fullName }) => {
            const response = await getEvents({ fullName, limit, offset });

            if (isErrorResponse(response)) {
                throw new Error(response.message || 'Failed to fetch events');
            }

            const events: SearchResultEntity[] = response.data.events.map(
                event => ({
                    id: event.id,
                    slug: event.slug,
                    title: event.name,
                    subtitle: formatCompactDateTime(event.date, event.time),
                    initials: initialsFormatter(event.fullName),
                    link: `/events/${event.slug}`,
                    imageUrl: event.posterURI ?? event.bannerURI ?? '',
                }),
            );

            return {
                data: events,
                totalCount: response.data.eventCount,
            };
        },
        params: { fullName: trimmedQuery },
        enabled: enabled && shouldSearch,
        initialPageSize,
        pageSize,
        // Search results are not saved on the phone (R71).
        meta: { persist: false },
    });
}
