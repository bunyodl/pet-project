import { type UseQueryResult, useQuery } from '@tanstack/react-query';

import { unwrap } from '@/shared/api/unwrap';

import type {
    GetFighterDetailsRequest,
    GetFighterDetailsResponse,
} from '../../api/contracts/get-fighter-details.contract';
import { getFighterDetails } from '../../api/get-fighter-details.api';
import { fighterQueryKeys } from '../query-keys';

export function useGetFighterDetails(
    params: GetFighterDetailsRequest,
): UseQueryResult<GetFighterDetailsResponse> {
    return useQuery({
        queryKey: fighterQueryKeys.detail(params.fighterSlug),
        queryFn: async () => {
            const response = await getFighterDetails(params);

            return unwrap(response, 'Failed to fetch fighter details');
        },
        enabled: Boolean(params.fighterSlug),
        staleTime: 1000 * 60 * 5, // 5 minutes
    });
}
