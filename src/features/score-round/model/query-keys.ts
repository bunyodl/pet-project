import type { RoundScoringPhase } from '@/shared/api/mock/round-scoring/round-scoring';

export const roundScoringKeys = {
    all: ['round-scoring'] as const,
    state: (fightId: number, forcePhase: RoundScoringPhase | undefined) =>
        [...roundScoringKeys.all, 'state', fightId, forcePhase] as const,
    cards: (scope: string) =>
        [...roundScoringKeys.all, 'cards', scope] as const,
    stats: (fightId: number, phase: RoundScoringPhase) =>
        [...roundScoringKeys.all, 'stats', fightId, phase] as const,
} as const;
