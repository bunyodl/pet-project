import type { SavedRound } from '@/shared/api/mock/round-scoring/round-scoring';

import type { RoundPick } from '../types/score-fight.type';

export function pickedRounds(picks: readonly RoundPick[]): SavedRound[] {
    return picks.flatMap(({ winner, margin }, index) =>
        winner && margin
            ? [{ round: index + 1, winner, margin, scoredLive: false }]
            : [],
    );
}
