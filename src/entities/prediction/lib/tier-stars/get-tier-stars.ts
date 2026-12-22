import type { PredictionTier } from '../../types/prediction-tier.type';

export interface TierStars {
    filled: number;
    total: number;
}

const STARS_PER_TIER = 3;
const PRESTIGE_FROM_LEVEL = 50;
const PRESTIGE_EVERY = 10;

const TIER_LEVELS: Record<
    Exclude<PredictionTier, 'Hall of Famer'>,
    { first: number; last: number }
> = {
    Beginner: { first: 1, last: 5 },
    Prospect: { first: 6, last: 10 },
    Contender: { first: 11, last: 20 },
    Challenger: { first: 21, last: 30 },
    Champion: { first: 31, last: 50 },
};

export function getTierStars(tier: PredictionTier, level: number): TierStars {
    if (tier === 'Hall of Famer') {
        const prestige = Math.max(
            0,
            Math.floor((level - PRESTIGE_FROM_LEVEL) / PRESTIGE_EVERY),
        );
        return { filled: prestige, total: prestige };
    }
    const { first, last } = TIER_LEVELS[tier];
    const middle = Math.floor((first + last) / 2);
    const filled = level >= last ? 3 : level >= middle ? 2 : 1;
    return { filled, total: STARS_PER_TIER };
}
