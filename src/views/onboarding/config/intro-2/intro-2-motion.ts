import { cubicBezier } from 'react-native-reanimated';

export interface Intro2CardMotion {
    rotation: string;
    popDelayMs: number;
    floatMs: number;
    floatDelayMs: number;
}

export const GRID_SIZE = 24;
export const GRID_DOT_RADIUS = 1.3;
export const GRID_DOT_OPACITY = 0.16;
export const GRID_DRIFT_MS = 6000;

export const POP_MS = 700;
export const POP_EASING = cubicBezier(0.2, 0.9, 0.3, 1.25);
export const POP_RISE = 46;
export const POP_SCALE_FROM = 0.9;
export const FLOAT_RISE = 9;

export const CARD_SHADOW_EVENT = '0 8px 24px rgba(16, 24, 40, 0.12)';
export const CARD_SHADOW = '0 8px 24px rgba(16, 24, 40, 0.1)';

export const EVENT_CARD: Intro2CardMotion = {
    rotation: '-4deg',
    popDelayMs: 150,
    floatMs: 5000,
    floatDelayMs: 900,
};
export const FIGHTER_CARD: Intro2CardMotion = {
    rotation: '3deg',
    popDelayMs: 400,
    floatMs: 5600,
    floatDelayMs: 1100,
};
export const RESULT_CARD: Intro2CardMotion = {
    rotation: '0deg',
    popDelayMs: 650,
    floatMs: 6200,
    floatDelayMs: 1400,
};

export const PING = {
    durationMs: 1600,
    delayMs: 1000,
    scaleTo: 2.6,
    opacityFrom: 0.6,
};
export const BADGE = { durationMs: 500, delayMs: 1200, overshoot: 1.25 };
