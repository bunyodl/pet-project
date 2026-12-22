import { cubicBezier } from 'react-native-reanimated';

import type { PredictionTier } from '@/entities/prediction';

export const TIER_ORDER: readonly PredictionTier[] = [
    'Beginner',
    'Prospect',
    'Contender',
    'Challenger',
    'Champion',
    'Hall of Famer',
];

export const HERO_MEDAL_HEIGHT = 116;
export const PATH_MEDAL_HEIGHT = { current: 56, other: 40 } as const;
export const FUTURE_TIER_OPACITY = 0.3;
export const FUTURE_TIER_FILTER = [{ grayscale: 1 }];
export const STAR_SIZE = 18;

export const FLAME_PULSE = {
    halfCycleMs: 800,
    scale: 0.12,
    rotateDeg: -4,
} as const;

export const XP_BAR_FILL = {
    durationMs: 1100,
    delayMs: 200,
    timing: cubicBezier(0.2, 0.8, 0.2, 1),
} as const;

export const TOP_500 = 500;
export const TROPHY_BADGE_SIZE = 64;
