import { cubicBezier } from 'react-native-reanimated';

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

export const NOTIFICATION_SHADOW = '0 10px 30px rgba(0, 0, 0, 0.25)';
