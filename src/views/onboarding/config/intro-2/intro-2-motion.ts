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
const GRID_DRIFT_MS = 6000;

const POP_MS = 700;
const POP_EASING = cubicBezier(0.2, 0.9, 0.3, 1.25);
const POP_RISE = 46;
const POP_SCALE_FROM = 0.9;
const FLOAT_RISE = 9;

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

const PING = {
    durationMs: 1600,
    delayMs: 1000,
    scaleTo: 2.6,
    opacityFrom: 0.6,
};
const BADGE = { durationMs: 500, delayMs: 1200, overshoot: 1.25 };

export const GRID_DRIFT = {
    animationName: {
        from: { transform: [{ translateX: 0 }, { translateY: 0 }] },
        to: {
            transform: [{ translateX: GRID_SIZE }, { translateY: GRID_SIZE }],
        },
    },
    animationDuration: GRID_DRIFT_MS,
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
} as const;

export const PING_RING = {
    animationName: {
        from: { opacity: PING.opacityFrom, transform: [{ scale: 1 }] },
        to: { opacity: 0, transform: [{ scale: PING.scaleTo }] },
    },
    animationDuration: PING.durationMs,
    animationDelay: PING.delayMs,
    animationTimingFunction: 'ease-out',
    animationIterationCount: 'infinite',
} as const;

export const BADGE_POP = {
    animationName: {
        '0%': { transform: [{ scale: 0 }] },
        '60%': { transform: [{ scale: BADGE.overshoot }] },
        '100%': { transform: [{ scale: 1 }] },
    },
    animationDuration: BADGE.durationMs,
    animationDelay: BADGE.delayMs,
    animationTimingFunction: 'ease-out',
    animationFillMode: 'both',
} as const;

export const cardFloat = (durationMs: number, delayMs: number) =>
    ({
        animationName: {
            '0%': { transform: [{ translateY: 0 }] },
            '50%': { transform: [{ translateY: -FLOAT_RISE }] },
            '100%': { transform: [{ translateY: 0 }] },
        },
        animationDuration: durationMs,
        animationDelay: delayMs,
        animationTimingFunction: 'ease-in-out',
        animationIterationCount: 'infinite',
    }) as const;

export const cardPop = (rotation: string, delayMs: number) =>
    ({
        animationName: {
            from: {
                opacity: 0,
                transform: [
                    { translateY: POP_RISE },
                    { rotate: rotation },
                    { scale: POP_SCALE_FROM },
                ],
            },
            to: {
                opacity: 1,
                transform: [{ translateY: 0 }, { rotate: rotation }, { scale: 1 }],
            },
        },
        animationDuration: POP_MS,
        animationDelay: delayMs,
        animationTimingFunction: POP_EASING,
        animationFillMode: 'both',
    }) as const;
