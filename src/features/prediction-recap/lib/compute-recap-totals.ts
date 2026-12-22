import type { UserPicksFight } from '@/entities/prediction';

import type { RecapTotals } from '../types/recap-totals.type';

export function countedPicks(fights: UserPicksFight[]): UserPicksFight[] {
    return fights.filter(fight => !fight.prediction.isVoided);
}

export function computeRecapTotals(fights: UserPicksFight[]): RecapTotals {
    const counted = countedPicks(fights);
    const right = counted.filter(
        fight => fight.prediction.isWinnerCorrect === true,
    ).length;
    const xp = counted.reduce(
        (sum, fight) => sum + fight.prediction.xpEarned,
        0,
    );
    const total = counted.length;

    return {
        right,
        total,
        xp,
        percent: total === 0 ? 0 : Math.round((right / total) * 100),
    };
}
