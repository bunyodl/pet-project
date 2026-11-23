import type { UserPicksEvent } from '@/entities/prediction';

export type EventPicksSummary = {
    correct: number;
    total: number;
    xp: number;
};

export function summarizeEventPicks(
    picks: UserPicksEvent,
): EventPicksSummary | null {
    const counted = picks.fights.filter(fight => !fight.prediction.isVoided);

    if (counted.length === 0) return null;

    return {
        correct: counted.filter(fight => fight.prediction.isWinnerCorrect)
            .length,
        total: counted.length,
        xp: counted.reduce((sum, fight) => sum + fight.prediction.xpEarned, 0),
    };
}
