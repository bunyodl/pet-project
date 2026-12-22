import type { PredictionTier } from '@/entities/prediction';

export interface LevelSnapshot {
    level: number;
    tier: PredictionTier;
}

export type LevelMoment = 'none' | 'level' | 'tier';
