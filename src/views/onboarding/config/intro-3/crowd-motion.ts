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
