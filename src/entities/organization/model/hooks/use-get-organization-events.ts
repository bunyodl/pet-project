import { type UseQueryResult, useQuery } from '@tanstack/react-query';

import { unwrap } from '@/shared/api/unwrap';

import type {
    GetOrganizationEventsRequest,
    GetOrganizationEventsResponse,
} from '../../api/contracts/get-organization-events.contract';
import { getOrganizationEvents } from '../../api/get-organization-events.api';
import { organizationQueryKeys } from '../query-keys';

const STALE_TIME_MS = 1000 * 60 * 5;

interface UseGetOrganizationEventsOptions {
    enabled?: boolean;
}

export function useGetOrganizationEvents(
    params: GetOrganizationEventsRequest,
    options?: UseGetOrganizationEventsOptions,
): UseQueryResult<GetOrganizationEventsResponse> {
    return useQuery({
        queryKey: organizationQueryKeys.eventsList(params),
        queryFn: async () => {
            const response = await getOrganizationEvents(params);

            return unwrap(response, "We couldn't load this organization's events. Try again.");
        },
        enabled: (options?.enabled ?? true) && Boolean(params.organizationSlug),
        staleTime: STALE_TIME_MS,
    });
}
