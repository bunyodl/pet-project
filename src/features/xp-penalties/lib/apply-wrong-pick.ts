import type { PredictionTier } from '@/entities/prediction';

import { penaltyForTier } from './penalty-for-tier';
import { tierFloorXp } from './tier-floor-xp';

interface WrongPick {
    xp: number;
    tier: PredictionTier;
    underdog: boolean;
}

export function applyWrongPick({ xp, tier, underdog }: WrongPick): number {
    if (underdog) {
        return xp;
    }
    const lowest = Math.max(tierFloorXp(tier), xp - penaltyForTier(tier));

    return Math.min(xp, lowest);
}
