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
        const prestige = Math.max(0, Math.floor((level - PRESTIGE_FROM_LEVEL) / PRESTIGE_EVERY));
        return { filled: prestige, total: prestige };
    }
    return { filled: getFilledStars(TIER_LEVELS[tier], level), total: STARS_PER_TIER };
}

function getFilledStars({ first, last }: { first: number; last: number }, level: number): number {
    if (level >= last) {
        return 3;
    }
    if (level >= Math.floor((first + last) / 2)) {
        return 2;
    }
    return 1;
}
