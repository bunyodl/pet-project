import { type UseQueryResult, useQuery } from '@tanstack/react-query';

import { unwrap } from '@/shared/api/unwrap';

import type { GetRegionsResponse } from '../../api/contracts/get-regions.contract';
import { getRegions } from '../../api/get-regions.api';
import { regionQueryKeys } from '../query-keys';

const STALE_TIME_MS = 1000 * 60 * 30;

export function useGetRegions(): UseQueryResult<GetRegionsResponse> {
    return useQuery({
        queryKey: regionQueryKeys.list(),
        queryFn: async () => {
            const response = await getRegions();

            return unwrap(response, "We couldn't load the regions. Try again.");
        },
        staleTime: STALE_TIME_MS,
    });
}
