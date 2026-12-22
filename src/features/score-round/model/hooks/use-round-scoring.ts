import { useQuery } from '@tanstack/react-query';

import { getRoundScoring } from '@/shared/api/mock/round-scoring/get-round-scoring';
import type { RoundScoringRequest } from '@/shared/api/mock/round-scoring/round-scoring';
import { useFeature } from '@/shared/hooks/use-feature';

import { roundScoringKeys } from '../query-keys';

export type RoundScoringParams = Omit<RoundScoringRequest, 'now'>;

export function useRoundScoring(params: RoundScoringParams) {
    const { enabled } = useFeature('roundScoringLive');

    return useQuery({
        queryKey: roundScoringKeys.state(params.fightId, params.forcePhase),
        queryFn: () => getRoundScoring({ ...params, now: Date.now() }),
        enabled,
        staleTime: Number.POSITIVE_INFINITY,
        networkMode: 'always',
        meta: { persist: false },
    });
}
