import type { PredictionTier } from './prediction-tier.type';

export interface PredictionProfile {
    totalXp: number;
    level: number;
    tier: PredictionTier;
    xpForCurrentLevel: number;
    xpForNextLevel: number;
    levelProgress: number;
    wins: number;
    losses: number;
    accuracy: number;
    currentWinStreak: number;
    bestWinStreak: number;
}
