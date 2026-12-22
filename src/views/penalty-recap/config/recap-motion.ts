import { cubicBezier } from 'react-native-reanimated';

export const POP = {
    keyframes: {
        '0%': { opacity: 0, transform: [{ scale: 0.6 }] },
        '70%': { opacity: 1, transform: [{ scale: 1.08 }] },
        '100%': { opacity: 1, transform: [{ scale: 1 }] },
    },
    durationMs: 600,
    delaysMs: { score: 200, net: 450 },
} as const;

export const RISE = {
    keyframes: {
        from: { opacity: 0, transform: [{ translateY: 14 }] },
        to: { opacity: 1, transform: [{ translateY: 0 }] },
    },
    durationMs: 500,
    delaysMs: { breakdown: 500, level: 650 },
} as const;

export const BAR_FILL = {
    durationMs: 1200,
    delayMs: 900,
    timing: cubicBezier(0.2, 0.8, 0.2, 1),
} as const;

export const LEVEL_MEDAL = { width: 32, height: 40 } as const;

export const NET_XP_CLASS =
    'text-[34px] leading-none text-[oklch(0.86_0.13_150)]';
