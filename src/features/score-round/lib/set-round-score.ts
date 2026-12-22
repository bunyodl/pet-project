import type { SavedRound } from '@/shared/api/mock/round-scoring/round-scoring';

import type { RoundClock } from '../types/round-score.type';
import { canEditRound } from './round-window';

export function setRoundScore(
    saved: readonly SavedRound[],
    entry: SavedRound,
    clock: RoundClock,
): SavedRound[] {
    if (!canEditRound(entry.round, clock)) {
        throw new Error(`Round ${entry.round} is locked.`);
    }
    return [...saved.filter(({ round }) => round !== entry.round), entry].sort(
        (a, b) => a.round - b.round,
    );
}
