import type { SavedRound } from '@/shared/api/mock/round-scoring/round-scoring';

export function completedRoundCount(
    scheduled: number | null,
    finishedAtRound: number | null,
): number | null {
    if (scheduled === null || finishedAtRound === null || finishedAtRound < 1) {
        return scheduled;
    }
    return Math.min(scheduled, finishedAtRound);
}

export function withinRounds(
    saved: readonly SavedRound[],
    roundCount: number | null,
): SavedRound[] {
    return saved.filter(({ round }) => roundCount === null || round <= roundCount);
}
