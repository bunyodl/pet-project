import type { RoundScoringPhase } from '@/shared/api/mock/round-scoring/round-scoring';

export interface LiveRound {
    endedRound: number;
    nextRoundStartsAt: number;
}

export interface LiveRoundRequest {
    fightId: number;
    roundCount: number;
    phase: RoundScoringPhase;
    now: number;
}
