import { type UseQueryResult, useQuery } from '@tanstack/react-query';

import { unwrap } from '@/shared/api/unwrap';

import type {
    GetOrganizationDetailsRequest,
    GetOrganizationDetailsResponse,
} from '../../api/contracts/get-organization-details.contract';
import { getOrganizationDetails } from '../../api/get-organization-details.api';
import { organizationQueryKeys } from '../query-keys';

const STALE_TIME_MS = 1000 * 60 * 5;

export function useGetOrganizationDetails(
    params: GetOrganizationDetailsRequest,
): UseQueryResult<GetOrganizationDetailsResponse> {
    return useQuery({
        queryKey: organizationQueryKeys.detail(params),
        queryFn: async () => {
            const response = await getOrganizationDetails(params);

            return unwrap(response, "We couldn't load this organization. Try again.");
        },
        enabled: Boolean(params.organizationSlug),
        staleTime: STALE_TIME_MS,
    });
}
