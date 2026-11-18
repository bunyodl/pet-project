import { type UseQueryResult, useQuery } from '@tanstack/react-query';

import { isErrorResponse } from '@/shared/utils/is-error-response';

import type { GetRegionsResponse } from '../api/contracts/get-regions.contract';
import { getRegions } from '../api/get-regions.api';
import { regionQueryKeys } from '../model/query-keys';

export function useGetRegions(): UseQueryResult<GetRegionsResponse> {
    return useQuery({
        queryKey: regionQueryKeys.list(),
        queryFn: async () => {
            const response = await getRegions();

            if (isErrorResponse(response)) {
                throw new Error(response.message || 'Failed to fetch regions');
            }

            return response.data;
        },
        // Regions rarely change; saved copy is reused for 30 minutes.
        staleTime: 1000 * 60 * 30,
    });
}
