import { cubicBezier } from 'react-native-reanimated';

import {
    BRAND_BLUE,
    WHITE,
} from '@/views/onboarding/shared/config/onboarding-style';
import type { FlashDot } from '@/views/onboarding/shared/ui/flash-dots';
import type { SweepBeamsConfig } from '@/views/onboarding/shared/ui/sweep-beams';

const FLASH_POINTS = [
    [52, 250, 400],
    [118, 232, 2200],
    [176, 262, 1100],
    [236, 238, 3000],
    [298, 256, 900],
    [350, 236, 2600],
    [88, 286, 3600],
    [262, 284, 1700],
] as const;

const FLASH_SIZE = 5;

export const FLASH_DOTS: readonly FlashDot[] = FLASH_POINTS.map(
    ([x, y, delayMs]) => ({ x, y, delayMs, size: FLASH_SIZE }),
);

export const FLASH_GLOW = '0 0 10px 3px rgba(255, 255, 255, 0.6)';

export const FLASH_MOTION = {
    animationName: {
        '0%': { opacity: 0 },
        '2%': { opacity: 1 },
        '7%': { opacity: 0 },
        '100%': { opacity: 0 },
    },
    animationDuration: 4500,
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
} as const;

export const SWEEP_BEAMS: SweepBeamsConfig = {
    width: 190,
    height: 520,
    top: -40,
    edgeOffset: -20,
    durationMs: 9000,
    left: { color: BRAND_BLUE, opacity: 0.13, fromDeg: -20, toDeg: 6 },
    right: { color: WHITE, opacity: 0.07, fromDeg: 20, toDeg: -6 },
};

export const BOB = {
    animationName: {
        '0%': { transform: [{ translateY: 0 }] },
        '50%': { transform: [{ translateY: -3 }] },
        '100%': { transform: [{ translateY: 0 }] },
    },
    animationTimingFunction: 'ease-in-out',
    animationIterationCount: 'infinite',
} as const;

const SCREEN_OFF = {
    opacity: 0.3,
    boxShadow: '0 0 0 0 rgba(50, 119, 255, 0)',
} as const;
const SCREEN_ON_BLUE = {
    opacity: 1,
    boxShadow: '0 0 16px 5px rgba(50, 119, 255, 0.6)',
} as const;
const SCREEN_OFF_GREEN = {
    opacity: 0.3,
    boxShadow: '0 0 0 0 rgba(120, 230, 160, 0)',
} as const;
const SCREEN_ON_GREEN = {
    opacity: 1,
    boxShadow: '0 0 16px 5px rgba(120, 230, 160, 0.5)',
} as const;

const SCREEN_TIMING = {
    animationDuration: 7000,
    animationDelay: 300,
    animationTimingFunction: 'ease-in-out',
    animationIterationCount: 'infinite',
    animationFillMode: 'both',
} as const;

export const SCREEN_MOTION = {
    a: {
        animationName: {
            '0%': SCREEN_OFF,
            '6%': SCREEN_OFF,
            '9%': SCREEN_ON_BLUE,
            '30%': SCREEN_ON_BLUE,
            '42%': SCREEN_OFF,
            '100%': SCREEN_OFF,
        },
        ...SCREEN_TIMING,
    },
    b: {
        animationName: {
            '0%': SCREEN_OFF_GREEN,
            '34%': SCREEN_OFF_GREEN,
            '37%': SCREEN_ON_GREEN,
            '62%': SCREEN_ON_GREEN,
            '72%': SCREEN_OFF_GREEN,
            '100%': SCREEN_OFF_GREEN,
        },
        ...SCREEN_TIMING,
    },
} as const;

const hidden = (translateY: number, scale: number) =>
    ({ opacity: 0, transform: [{ translateY }, { scale }] }) as const;
const shown = (translateY: number) =>
    ({ opacity: 1, transform: [{ translateY }, { scale: 1 }] }) as const;

const NOTIFICATION_TIMING = {
    animationDuration: 7000,
    animationDelay: 300,
    animationTimingFunction: cubicBezier(0.2, 0.8, 0.2, 1),
    animationIterationCount: 'infinite',
    animationFillMode: 'both',
} as const;

export const PICKS_CARD_MOTION = {
    animationName: {
        '0%': hidden(-44, 0.96),
        '8%': shown(5),
        '11%': shown(0),
        '82%': shown(0),
        '92%': hidden(-14, 0.98),
        '100%': hidden(-14, 0.98),
    },
    ...NOTIFICATION_TIMING,
} as const;

export const RESULT_CARD_MOTION = {
    animationName: {
        '0%': hidden(-34, 0.96),
        '28%': hidden(-34, 0.96),
        '36%': shown(4),
        '39%': shown(0),
        '82%': shown(0),
        '92%': hidden(-14, 0.98),
        '100%': hidden(-14, 0.98),
    },
    ...NOTIFICATION_TIMING,
} as const;

const ring = (deg: number) => ({ transform: [{ rotate: `${deg}deg` }] });

export const BELL_MOTION = {
    animationName: {
        '0%': ring(0),
        '8%': ring(0),
        '10%': ring(16),
        '13%': ring(-14),
        '16%': ring(9),
        '19%': ring(-5),
        '22%': ring(0),
        '100%': ring(0),
    },
    animationDuration: 7000,
    animationDelay: 300,
    animationTimingFunction: 'ease-in-out',
    animationIterationCount: 'infinite',
} as const;

const pop = (scale: number) => ({ transform: [{ scale }] });

export const WIN_MOTION = {
    animationName: {
        '0%': pop(0),
        '36%': pop(0),
        '42%': pop(1.25),
        '46%': pop(1),
        '100%': pop(1),
    },
    animationDuration: 7000,
    animationDelay: 300,
    animationTimingFunction: 'ease-out',
    animationFillMode: 'both',
    animationIterationCount: 'infinite',
} as const;
