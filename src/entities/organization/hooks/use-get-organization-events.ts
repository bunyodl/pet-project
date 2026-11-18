import { type UseQueryResult, useQuery } from '@tanstack/react-query';

import { isErrorResponse } from '@/shared/utils/is-error-response';

import type {
    GetOrganizationEventsRequest,
    GetOrganizationEventsResponse,
} from '../api/contracts/get-organization-events.contract';
import { getOrganizationEvents } from '../api/get-organization-events.api';
import { organizationQueryKeys } from '../model/query-keys';

interface UseGetOrganizationEventsOptions {
    enabled?: boolean;
}

// One page of organization events; web loads it in a server component.
export function useGetOrganizationEvents(
    params: GetOrganizationEventsRequest,
    options?: UseGetOrganizationEventsOptions,
): UseQueryResult<GetOrganizationEventsResponse> {
    return useQuery({
        queryKey: organizationQueryKeys.eventsList(params),
        queryFn: async () => {
            const response = await getOrganizationEvents(params);

            if (isErrorResponse(response)) {
                throw new Error(
                    response.message || 'Failed to fetch organization events',
                );
            }

            return response.data;
        },
        enabled: (options?.enabled ?? true) && Boolean(params.organizationSlug),
        staleTime: 1000 * 60 * 5, // 5 minutes
    });
}
