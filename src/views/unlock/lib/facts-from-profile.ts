import type { PredictionProfile, PredictionTier } from '@/entities/prediction';

import { TIER_NAMES } from '@/shared/ui/tier-medal';

import type { UnlockFacts } from '../types/unlock-content.type';

export function factsFromProfile(
    profile: PredictionProfile,
    seenTier: PredictionTier | null,
    tonightXp: number | null,
): UnlockFacts {
    const { level, tier, totalXp, xpForNextLevel } = profile;
    const tierBelow = TIER_NAMES[TIER_NAMES.indexOf(tier) - 1] ?? tier;

    return {
        level,
        tier,
        previousTier: seenTier && seenTier !== tier ? seenTier : tierBelow,
        xpToNextLevel: Math.max(0, xpForNextLevel - totalXp),
        tonightXp,
    };
}
