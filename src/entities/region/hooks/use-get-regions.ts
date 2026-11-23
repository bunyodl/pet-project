import { type UseQueryResult, useQuery } from '@tanstack/react-query';

import { unwrap } from '@/shared/api/unwrap';

import type { GetRegionsResponse } from '../api/contracts/get-regions.contract';
import { getRegions } from '../api/get-regions.api';
import { regionQueryKeys } from '../model/query-keys';

export function useGetRegions(): UseQueryResult<GetRegionsResponse> {
    return useQuery({
        queryKey: regionQueryKeys.list(),
        queryFn: async () => {
            const response = await getRegions();

            return unwrap(response, 'Failed to fetch regions');
        },
        // Regions rarely change; saved copy is reused for 30 minutes.
        staleTime: 1000 * 60 * 30,
    });
}
