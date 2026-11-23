import { unwrap } from '@/shared/api/unwrap';
import {
    type UseInfiniteEntityQueryResult,
    useInfiniteEntityQuery,
} from '@/shared/hooks/use-infinite-entity-query';

import type { GetEventsRequest } from '../../api/contracts/get-events.contract';
import { getEvents } from '../../api/get-events.api';
import type { EventSummaryResponse } from '../../types/event-summary-response.type';
import { eventQueryKeys } from '../query-keys';

interface UseGetEventsInfiniteOptions {
    enabled?: boolean;
    initialPageSize?: number;
    pageSize?: number;
    meta?: { persist?: boolean };
}

type EventsQueryParams = Omit<GetEventsRequest, 'offset' | 'limit'>;

interface UseGetEventsInfiniteResult
    extends UseInfiniteEntityQueryResult<EventSummaryResponse> {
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
            const page = unwrap(
                await getEvents({
                    ...queryParams,
                    limit,
                    offset,
                }),
                'Failed to fetch events',
            );

            return { data: page.events, totalCount: page.eventCount };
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
