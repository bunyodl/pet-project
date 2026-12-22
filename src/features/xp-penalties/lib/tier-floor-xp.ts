import type { PredictionTier } from '@/entities/prediction';

import { TIER_FLOOR_XP } from '../config/penalty-rules';

export function tierFloorXp(tier: PredictionTier): number {
    return TIER_FLOOR_XP[tier];
}
