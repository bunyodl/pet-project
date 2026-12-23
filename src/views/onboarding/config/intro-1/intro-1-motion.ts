import { Easing } from 'react-native-reanimated';

import { BRAND_BLUE, WHITE } from '@/views/onboarding/config/shared/onboarding-style';
import type { FlashDot } from '@/views/onboarding/ui/shared/flash-dots';
import type { SweepBeamsConfig } from '@/views/onboarding/ui/shared/sweep-beams';

const FLASH_POINTS = [
    [38, 92, 200],
    [82, 128, 1100],
    [126, 84, 2300],
    [171, 118, 700],
    [214, 96, 1800],
    [262, 132, 2900],
    [304, 88, 400],
    [348, 120, 1500],
    [60, 176, 2600],
    [110, 206, 900],
    [284, 190, 2100],
    [330, 214, 3300],
    [150, 60, 3700],
    [240, 58, 1300],
] as const;

const LARGE_DOT_EVERY = 3;
const LARGE_DOT = 6;
const SMALL_DOT = 4;

export const FLASH_DOTS: readonly FlashDot[] = FLASH_POINTS.map(([x, y, delayMs], index) => ({
    x,
    y,
    delayMs,
    size: index % LARGE_DOT_EVERY === 0 ? LARGE_DOT : SMALL_DOT,
}));

export const FLASH_GLOW = '0 0 10px 3px rgba(255, 255, 255, 0.55)';

export const FLASH_MOTION = {
    animationName: {
        '0%': { opacity: 0, transform: [{ scale: 0.4 }] },
        '3%': { opacity: 1, transform: [{ scale: 1 }] },
        '9%': { opacity: 0, transform: [{ scale: 0.6 }] },
        '100%': { opacity: 0, transform: [{ scale: 0.4 }] },
    },
    animationDuration: 4000,
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
} as const;

export const SWEEP_BEAMS: SweepBeamsConfig = {
    width: 170,
    height: 540,
    top: -30,
    edgeOffset: -10,
    durationMs: 7000,
    left: { color: WHITE, opacity: 0.07, fromDeg: -16, toDeg: 9 },
    right: { color: BRAND_BLUE, opacity: 0.12, fromDeg: 16, toDeg: -9 },
};

export const STAT_LINES = ['4,800+ Fighters', '120 Organizations', 'Every Result, Live'] as const;
export const STAT_DELAY_MS = 1200;
export const STAT_STEP_MS = 3000;

export const FLOOR_BOX = 300;
export const FLOOR_VIEWBOX = '45 85 300 300';
const FLOOR_PERSPECTIVE = 700;
const FLOOR_TILT = '62deg';
export const FLOOR_TRANSFORM = [{ perspective: FLOOR_PERSPECTIVE }, { rotateX: FLOOR_TILT }];
export const RING_CENTER = { x: 195, y: 235 };
export const RING_RADIUS = 110;
export const FADE_RADIUS = 34;

export const OUTER_OCTAGON =
    '333.6,292.4 252.4,373.6 137.6,373.6 56.4,292.4 56.4,177.6 137.6,96.4 252.4,96.4 333.6,177.6';
export const INNER_OCTAGON =
    '304.0,280.2 240.2,344.0 149.8,344.0 86.0,280.2 86.0,189.8 149.8,126.0 240.2,126.0 304.0,189.8';
export const DASH_LENGTH = 920;

export const RIPPLE = {
    durationMs: 3000,
    blueDelayMs: 1600,
    whiteDelayMs: 3100,
    scaleFrom: 0.15,
    scaleTo: 1.5,
    opacityFrom: 0.8,
};
export const DRAW = { durationMs: 1600, innerDelayMs: 350 };
export const FADE = { durationMs: 600, delayMs: 1400 };

export const easeOut = Easing.bezier(0, 0, 0.58, 1);
export const drawEase = Easing.bezier(0.65, 0, 0.35, 1);

export const STAT_CYCLE = {
    animationName: {
        '0%': { opacity: 0, transform: [{ translateY: 14 }] },
        '5%': { opacity: 1, transform: [{ translateY: 0 }] },
        '29%': { opacity: 1, transform: [{ translateY: 0 }] },
        '33%': { opacity: 0, transform: [{ translateY: -14 }] },
        '100%': { opacity: 0, transform: [{ translateY: -14 }] },
    },
    animationDuration: 9000,
    animationTimingFunction: 'ease-in-out',
    animationIterationCount: 'infinite',
} as const;
