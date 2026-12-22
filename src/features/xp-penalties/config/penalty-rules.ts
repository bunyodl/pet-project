import type { PredictionTier } from '@/entities/prediction';

export const PENALTY_BY_TIER: Record<PredictionTier, number> = {
    Beginner: 0,
    Prospect: 0,
    Contender: 2,
    Challenger: 3,
    Champion: 4,
    'Hall of Famer': 5,
};

export const TIER_FLOOR_XP: Record<PredictionTier, number> = {
    Beginner: 0,
    Prospect: 500,
    Contender: 2000,
    Challenger: 8250,
    Champion: 20750,
    'Hall of Famer': 65750,
};

export const TIER_FIRST_LEVEL: Record<PredictionTier, number> = {
    Beginner: 1,
    Prospect: 6,
    Contender: 11,
    Challenger: 21,
    Champion: 31,
    'Hall of Famer': 51,
};
