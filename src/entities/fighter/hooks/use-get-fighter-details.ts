import { type UseQueryResult, useQuery } from '@tanstack/react-query';

import { isErrorResponse } from '@/shared/utils/is-error-response';

import type {
    GetFighterDetailsRequest,
    GetFighterDetailsResponse,
} from '../api/contracts/get-fighter-details.contract';
import { getFighterDetails } from '../api/get-fighter-details.api';
import { fighterQueryKeys } from '../model/query-keys';

export function useGetFighterDetails(
    params: GetFighterDetailsRequest,
): UseQueryResult<GetFighterDetailsResponse> {
    return useQuery({
        queryKey: fighterQueryKeys.detail(params.fighterSlug),
        queryFn: async () => {
            const response = await getFighterDetails(params);

            if (isErrorResponse(response)) {
                throw new Error(
                    response.message || 'Failed to fetch fighter details',
                );
            }

            return response.data;
        },
        enabled: Boolean(params.fighterSlug),
        staleTime: 1000 * 60 * 5, // 5 minutes
    });
}
