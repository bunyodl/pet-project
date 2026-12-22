import type { FighterSide } from '@/shared/api/mock/round-scoring/round-scoring';

export const scoreFightKeys = {
    all: ['score-fight'] as const,
    cards: (scope: string) => [...scoreFightKeys.all, 'cards', scope] as const,
    scorecards: (scope: string) =>
        [...scoreFightKeys.all, 'scorecards', scope] as const,
    judging: (
        fightId: number,
        roundCount: number,
        winner: FighterSide | null,
    ) =>
        [
            ...scoreFightKeys.all,
            'judging',
            fightId,
            roundCount,
            winner,
        ] as const,
} as const;
