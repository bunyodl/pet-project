import { cubicBezier } from 'react-native-reanimated';

export const HERO = { height: 330, haloTop: 70, medalTop: 30 } as const;

export const MEDAL_SIZE = { width: 112, height: 141 } as const;

export const HALO_SIZE = 190;

export const MEDAL_IN = {
    animationName: {
        '0%': {
            opacity: 0,
            transform: [{ scale: 0.6 }, { rotate: '-8deg' }],
        },
        '60%': {
            opacity: 1,
            transform: [{ scale: 1.08 }, { rotate: '2deg' }],
        },
        '100%': { opacity: 1, transform: [{ scale: 1 }, { rotate: '0deg' }] },
    },
    animationDuration: 800,
    animationDelay: 100,
    animationTimingFunction: cubicBezier(0.2, 0.9, 0.3, 1.2),
    animationFillMode: 'both',
} as const;

export const HALO_PULSE = {
    animationName: {
        '0%': { opacity: 0.35, transform: [{ scale: 1 }] },
        '50%': { opacity: 0.7, transform: [{ scale: 1.06 }] },
        '100%': { opacity: 0.35, transform: [{ scale: 1 }] },
    },
    animationDuration: 3000,
    animationTimingFunction: 'ease-in-out',
    animationIterationCount: 'infinite',
} as const;

export const RISE = {
    from: { opacity: 0, transform: [{ translateY: 14 }] },
    to: { opacity: 1, transform: [{ translateY: 0 }] },
};

export const RISE_MS = 500;

export const RISE_DELAYS_MS = { heading: 300, rules: 450, cta: 600 } as const;
