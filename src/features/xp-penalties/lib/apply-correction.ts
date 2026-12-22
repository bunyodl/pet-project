import type { PredictionTier } from '@/entities/prediction';

import { penaltyForTier } from './penalty-for-tier';

type Correction = {
    xp: number;
    tier: PredictionTier;
    revokedXp: number;
    underdog: boolean;
};

export function applyCorrection({
    xp,
    tier,
    revokedXp,
    underdog,
}: Correction): number {
    return xp - revokedXp - (underdog ? 0 : penaltyForTier(tier));
}
