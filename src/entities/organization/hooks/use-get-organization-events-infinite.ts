import type { EventStatus } from '@/entities/event';

import {
    type UseInfiniteEntityQueryResult,
    useInfiniteEntityQuery,
} from '@/shared/hooks/use-infinite-entity-query';
import { isErrorResponse } from '@/shared/utils/is-error-response';

import type { GetOrganizationEventsRequest } from '../api/contracts/get-organization-events.contract';
import { getOrganizationEvents } from '../api/get-organization-events.api';
import { organizationQueryKeys } from '../model/query-keys';
import type { OrganizationEventResponse } from '../types/organization-event-responses.type';

interface UseGetOrganizationEventsInfiniteOptions {
    enabled?: boolean;
    initialPageSize?: number;
    pageSize?: number;
}

type OrganizationEventsQueryParams = Omit<
    GetOrganizationEventsRequest,
    'offset' | 'limit'
>;

interface UseGetOrganizationEventsInfiniteResult
    extends UseInfiniteEntityQueryResult<OrganizationEventResponse> {
    events: OrganizationEventResponse[];
}

export function useGetOrganizationEventsInfinite(
    organizationSlug: string,
    status: EventStatus | EventStatus[],
    {
        enabled = true,
        initialPageSize = 15,
        pageSize = 10,
    }: UseGetOrganizationEventsInfiniteOptions = {},
): UseGetOrganizationEventsInfiniteResult {
    const params: OrganizationEventsQueryParams = { organizationSlug, status };

    const result = useInfiniteEntityQuery<
        OrganizationEventResponse,
        OrganizationEventsQueryParams
    >({
        queryKey: organizationQueryKeys.infiniteEvents(params),
        queryFn: async ({ limit, offset, ...queryParams }) => {
            const response = await getOrganizationEvents({
                ...queryParams,
                limit,
                offset,
            });

            if (isErrorResponse(response)) {
                throw new Error(
                    response.message || 'Failed to fetch organization events',
                );
            }

            return {
                data: response.data.events,
                totalCount: response.data.eventsCount,
            };
        },
        params,
        enabled: enabled && Boolean(organizationSlug),
        initialPageSize,
        pageSize,
    });

    return {
        ...result,
        events: result.data,
    };
}
