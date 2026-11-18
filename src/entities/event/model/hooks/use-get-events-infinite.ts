import {
    type UseInfiniteEntityQueryResult,
    useInfiniteEntityQuery,
} from '@/shared/hooks/use-infinite-entity-query';
import { isErrorResponse } from '@/shared/utils/is-error-response';

import type { GetEventsRequest } from '../../api/contracts/get-events.contract';
import { getEvents } from '../../api/get-events.api';
import type { EventSummaryResponse } from '../../types/event-summary-response.type';
import { eventQueryKeys } from '../query-keys';

interface UseGetEventsInfiniteOptions {
    /** Whether the query should execute */
    enabled?: boolean;
    /** Number of items to fetch on first page */
    initialPageSize?: number;
    /** Number of items to fetch on subsequent pages */
    pageSize?: number;
    /** Query meta; `persist: false` keeps the query out of the saved cache */
    meta?: { persist?: boolean };
}

type EventsQueryParams = Omit<GetEventsRequest, 'offset' | 'limit'>;

interface UseGetEventsInfiniteResult
    extends UseInfiniteEntityQueryResult<EventSummaryResponse> {
    /** Alias for data - array of all fetched events */
    events: EventSummaryResponse[];
}

export function useGetEventsInfinite(
    params: EventsQueryParams = {},
    {
        enabled = true,
        initialPageSize = 10,
        pageSize = 10,
        meta,
    }: UseGetEventsInfiniteOptions = {},
): UseGetEventsInfiniteResult {
    const result = useInfiniteEntityQuery<
        EventSummaryResponse,
        EventsQueryParams
    >({
        queryKey: eventQueryKeys.infiniteList(params),
        queryFn: async ({ limit, offset, ...queryParams }) => {
            const response = await getEvents({
                ...queryParams,
                limit,
                offset,
            });

            if (isErrorResponse(response)) {
                throw new Error(response.message || 'Failed to fetch events');
            }

            return {
                data: response.data.events,
                totalCount: response.data.eventCount,
            };
        },
        params,
        enabled,
        initialPageSize,
        pageSize,
        meta,
    });

    return {
        ...result,
        events: result.data,
    };
}
