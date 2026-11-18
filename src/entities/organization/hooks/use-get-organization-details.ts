import { type UseQueryResult, useQuery } from '@tanstack/react-query';

import { isErrorResponse } from '@/shared/utils/is-error-response';

import type {
    GetOrganizationDetailsRequest,
    GetOrganizationDetailsResponse,
} from '../api/contracts/get-organization-details.contract';
import { getOrganizationDetails } from '../api/get-organization-details.api';
import { organizationQueryKeys } from '../model/query-keys';

export function useGetOrganizationDetails(
    params: GetOrganizationDetailsRequest,
): UseQueryResult<GetOrganizationDetailsResponse> {
    return useQuery({
        queryKey: organizationQueryKeys.detail(params),
        queryFn: async () => {
            const response = await getOrganizationDetails(params);

            if (isErrorResponse(response)) {
                throw new Error(
                    response.message || 'Failed to fetch organization details',
                );
            }

            return response.data;
        },
        enabled: Boolean(params.organizationSlug),
        staleTime: 1000 * 60 * 5, // 5 minutes
    });
}
