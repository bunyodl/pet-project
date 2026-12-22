import { useQuery } from '@tanstack/react-query';

import { getRoundStats } from '@/shared/api/mock/round-stats/get-round-stats';
import type { RoundStatsRequest } from '@/shared/api/mock/round-stats/round-stats';
import { useFeature } from '@/shared/hooks/use-feature';

import { roundScoringKeys } from '../query-keys';

export function useRoundStats(request: RoundStatsRequest) {
    const { enabled } = useFeature('roundStats');

    return useQuery({
        queryKey: roundScoringKeys.stats(request.fightId, request.phase),
        queryFn: () => getRoundStats(request),
        enabled: enabled && request.phase !== 'before',
        staleTime: Number.POSITIVE_INFINITY,
        networkMode: 'always',
        meta: { persist: false },
    });
}
