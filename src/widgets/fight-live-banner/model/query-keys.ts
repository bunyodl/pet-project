import type { RoundScoringPhase } from '@/shared/api/mock/round-scoring/round-scoring';

export const liveRoundKeys = {
    all: ['live-round'] as const,
    round: (fightId: number, phase: RoundScoringPhase) =>
        [...liveRoundKeys.all, fightId, phase] as const,
} as const;
