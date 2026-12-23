import { useQuery } from '@tanstack/react-query';

import { unwrap } from '@/shared/api/unwrap';

import { getFightPredictionStats } from '../../api/get-fight-prediction-stats.api';
import { predictionQueryKeys } from '../query-keys';

const EDGE_CACHE_MS = 1000 * 60;

export function useGetFightPredictionStats(fightId: number, enabled: boolean) {
    return useQuery({
        queryKey: predictionQueryKeys.fightStats(fightId),
        queryFn: async () => {
            const response = await getFightPredictionStats(fightId);

            return unwrap(response, "We couldn't load the fan picks for this fight. Try again.")
                .fightPredictionStats;
        },
        staleTime: EDGE_CACHE_MS,
        enabled,
    });
}
