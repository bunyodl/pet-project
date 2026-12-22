import type { PredictionTier } from '@/entities/prediction';

export type UnlockKind = 'level' | 'tier' | 'achievement';

export interface UnlockMoment {
    kind: 'level' | 'tier';
    level: number;
    tier: PredictionTier;
    previousTier: PredictionTier;
    xpToNextLevel: number;
    tonightXp: number | null;
    eventSlug: string | null;
}
