import { useQuery } from '@tanstack/react-query';

import { getAfterFightJudging } from '@/shared/api/mock/round-scoring/get-after-fight-judging';
import type { AfterFightJudgingRequest } from '@/shared/api/mock/round-scoring/round-scoring';
import { useFeature } from '@/shared/hooks/use-feature';

import { scoreFightKeys } from '../query-keys';

export function useAfterFightJudging(request: AfterFightJudgingRequest) {
    const { enabled } = useFeature('roundScoringAfterFight');
    const { fightId, roundCount, winner } = request;

    return useQuery({
        queryKey: scoreFightKeys.judging(fightId, roundCount, winner),
        queryFn: () => getAfterFightJudging(request),
        enabled,
        staleTime: Number.POSITIVE_INFINITY,
        networkMode: 'always',
        meta: { persist: false },
    });
}
