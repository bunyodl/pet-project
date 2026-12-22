import type { PredictionProfile } from '@/entities/prediction';

import { TIER_NAMES } from '@/shared/ui/tier-medal';

import type { UnlockFacts } from '../types/unlock-content.type';

export function factsFromProfile(profile: PredictionProfile): UnlockFacts {
    const { level, tier, totalXp, xpForNextLevel } = profile;

    return {
        level,
        tier,
        previousTier: TIER_NAMES[TIER_NAMES.indexOf(tier) - 1] ?? tier,
        xpToNextLevel: Math.max(0, xpForNextLevel - totalXp),
        tonightXp: null,
    };
}
