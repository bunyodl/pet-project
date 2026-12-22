import type { UnlockMoment } from '@/features/prediction-recap';

import type { PredictionTier } from '@/entities/prediction';

import type { AchievementUnlock } from '@/shared/api/mock/achievement-unlock/achievement-unlock';

export type UnlockFacts = Omit<UnlockMoment, 'kind' | 'eventSlug'>;

export type UnlockStageData =
    | { kind: 'level'; level: number }
    | { kind: 'tier'; tier: PredictionTier; previousTier: PredictionTier }
    | { kind: 'achievement'; achievement: AchievementUnlock };

export type PillTone = 'epic' | 'plain';

export interface UnlockContent {
    stage: UnlockStageData;
    eyebrow: string;
    title: string;
    body: string;
    pill: string | null;
    pillTone: PillTone;
    share: string;
}
