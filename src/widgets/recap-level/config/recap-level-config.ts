import { cubicBezier } from 'react-native-reanimated';

export const LEVEL_MEDAL = { width: 32, height: 40 } as const;

export const XP_BAR_FILL = {
    fromPercent: 12,
    durationMs: 1200,
    delayMs: 900,
    timing: cubicBezier(0.2, 0.8, 0.2, 1),
} as const;
