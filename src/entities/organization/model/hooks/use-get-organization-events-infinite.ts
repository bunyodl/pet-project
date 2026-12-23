import { unwrap } from '@/shared/api/unwrap';
import {
    type UseInfiniteEntityQueryResult,
    useInfiniteEntityQuery,
} from '@/shared/hooks/use-infinite-entity-query';
import type { EventStatus } from '@/shared/types/fight/event-status.type';

import type { GetOrganizationEventsRequest } from '../../api/contracts/get-organization-events.contract';
import { getOrganizationEvents } from '../../api/get-organization-events.api';
import type { OrganizationEventResponse } from '../../types/organization-event-responses.type';
import { organizationQueryKeys } from '../query-keys';

interface UseGetOrganizationEventsInfiniteOptions {
    enabled?: boolean;
    initialPageSize?: number;
    pageSize?: number;
}

type OrganizationEventsQueryParams = Omit<GetOrganizationEventsRequest, 'offset' | 'limit'>;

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

    const result = useInfiniteEntityQuery<OrganizationEventResponse, OrganizationEventsQueryParams>(
        {
            queryKey: organizationQueryKeys.infiniteEvents(params),
            queryFn: async ({ limit, offset, ...queryParams }) => {
                const page = unwrap(
                    await getOrganizationEvents({
                        ...queryParams,
                        limit,
                        offset,
                    }),
                    "We couldn't load this organization's events. Try again.",
                );

                return { data: page.events, totalCount: page.eventsCount };
            },
            params,
            enabled: enabled && Boolean(organizationSlug),
            initialPageSize,
            pageSize,
        },
    );

    return {
        ...result,
        events: result.data,
    };
}
