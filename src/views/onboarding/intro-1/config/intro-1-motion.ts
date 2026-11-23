import { Easing } from 'react-native-reanimated';

import type { FlashDot } from '@/views/onboarding/shared/ui/flash-dots';

export const FLASH_DOTS: readonly FlashDot[] = [
    { x: 38, y: 92, delayMs: 200 },
    { x: 82, y: 128, delayMs: 1100 },
    { x: 126, y: 84, delayMs: 2300 },
    { x: 171, y: 118, delayMs: 700 },
    { x: 214, y: 96, delayMs: 1800 },
    { x: 262, y: 132, delayMs: 2900 },
    { x: 304, y: 88, delayMs: 400 },
    { x: 348, y: 120, delayMs: 1500 },
    { x: 60, y: 176, delayMs: 2600 },
    { x: 110, y: 206, delayMs: 900 },
    { x: 284, y: 190, delayMs: 2100 },
    { x: 330, y: 214, delayMs: 3300 },
    { x: 150, y: 60, delayMs: 3700 },
    { x: 240, y: 58, delayMs: 1300 },
];

export const STAT_LINES = [
    '4,800+ Fighters',
    '120 Organizations',
    'Every Result, Live',
] as const;
export const STAT_DELAY_MS = 1200;
export const STAT_STEP_MS = 3000;

export const FLOOR_BOX = 300;
export const FLOOR_VIEWBOX = '45 85 300 300';
export const FLOOR_PERSPECTIVE = 700;
export const FLOOR_TILT = '62deg';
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
