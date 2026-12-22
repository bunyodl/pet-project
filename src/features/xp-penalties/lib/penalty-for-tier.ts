import type { PredictionTier } from '@/entities/prediction';

import { PENALTY_BY_TIER } from '../config/penalty-rules';

export function penaltyForTier(tier: PredictionTier): number {
    return PENALTY_BY_TIER[tier];
}
