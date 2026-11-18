import type { PredictionProfile } from '../model/types/prediction-profile.type';

export const PREDICTION_PROFILE_DEFAULTS: PredictionProfile = {
    totalXp: 0,
    level: 0,
    tier: 'Beginner',
    xpForCurrentLevel: 0,
    xpForNextLevel: 1000,
    levelProgress: 0,
    wins: 0,
    losses: 0,
    accuracy: 0,
    currentWinStreak: 0,
    bestWinStreak: 0,
};

export const PICKS_COUNT_DEFAULTS = {
    activePicksCount: 0,
    pastPicksCount: 0,
} as const;
