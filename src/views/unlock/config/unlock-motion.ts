import { cubicBezier } from 'react-native-reanimated';

import { RARITY_CLASSES } from '@/shared/ui/achievement-badge-palette';

export const RAYS = {
    box: 620,
    centerTop: 290,
    count: 12,
    width: 46,
    length: 310,
    stepDeg: 30,
    opacity: { even: 0.06, odd: 0.035 },
    spinMs: 24000,
} as const;

const RAY_CENTER = RAYS.box / 2;
const RAY_HALF_WIDTH = RAYS.width / 2;
const RAY_TIP_Y = RAY_CENTER - RAYS.length;

export const RAY_GEOMETRY = {
    center: RAY_CENTER,
    points: `${RAY_CENTER - RAY_HALF_WIDTH},${RAY_TIP_Y} ${RAY_CENTER + RAY_HALF_WIDTH},${RAY_TIP_Y} ${RAY_CENTER},${RAY_CENTER}`,
    angles: Array.from({ length: RAYS.count }, (_, index) => index * RAYS.stepDeg),
};

export const SPIN = {
    from: { transform: [{ rotate: '0deg' }] },
    to: { transform: [{ rotate: '360deg' }] },
};

const CONFETTI_COLORS = [
    'bg-primary',
    'bg-gold-border',
    'bg-on-dark',
    RARITY_CLASSES.epic.chip,
    'bg-fighter-won',
];

export const CONFETTI_TOP = 40;

export const CONFETTI = Array.from({ length: 18 }, (_, index) => ({
    id: index,
    left: 12 + ((index * 53) % 366),
    width: index % 3 ? 7 : 10,
    height: index % 2 ? 12 : 7,
    colorClass: CONFETTI_COLORS[index % CONFETTI_COLORS.length] ?? '',
    durationMs: 2600 + (index % 4) * 400,
    delayMs: (index * 230) % 2200,
}));

export const FALL = {
    '0%': { opacity: 0, transform: [{ translateY: -40 }, { rotate: '0deg' }] },
    '10%': { opacity: 1 },
    '100%': {
        opacity: 0,
        transform: [{ translateY: 560 }, { rotate: '540deg' }],
    },
};

export const RISE = {
    from: { opacity: 0, transform: [{ translateY: 16 }] },
    to: { opacity: 1, transform: [{ translateY: 0 }] },
};

export const RISE_MS = 500;

export const RISE_DELAYS_MS = {
    eyebrow: 100,
    title: 600,
    body: 750,
    pill: 900,
    footer: 1000,
} as const;

export const EYEBROW_BELOW_SAFE_TOP = 40;

export const RING = {
    size: 200,
    radius: 88,
    stroke: 10,
    circumference: 553,
    drawMs: 1200,
    delayMs: 200,
} as const;

export const RING_CENTER = RING.size / 2;

export const RING_TURN = [{ rotate: '-90deg' }];

export const RING_DRAW = {
    animationName: {
        from: { strokeDashoffset: RING.circumference },
        to: { strokeDashoffset: 0 },
    },
    animationDuration: RING.drawMs,
    animationDelay: RING.delayMs,
    animationTimingFunction: 'ease-out',
    animationFillMode: 'both',
} as const;

export const COUNT_IN = {
    animationName: {
        '0%': { opacity: 0, transform: [{ translateY: 30 }] },
        '40%': { opacity: 0, transform: [{ translateY: 30 }] },
        '70%': { opacity: 1, transform: [{ translateY: -4 }] },
        '100%': { opacity: 1, transform: [{ translateY: 0 }] },
    },
    animationDuration: 900,
    animationDelay: 300,
    animationTimingFunction: 'ease-out',
    animationFillMode: 'both',
} as const;

const shown = { opacity: 1, transform: [{ scale: 1 }, { translateY: 0 }] };
const gone = { opacity: 0, transform: [{ scale: 0.6 }, { translateY: -20 }] };

export const MEDAL_OUT = {
    animationName: { '0%': shown, '30%': shown, '60%': gone, '100%': gone },
    animationDuration: 1800,
    animationTimingFunction: 'ease-in-out',
    animationFillMode: 'both',
} as const;

export const MEDAL_IN = {
    animationName: {
        '0%': { opacity: 0, transform: [{ scale: 0.4 }] },
        '45%': { opacity: 0, transform: [{ scale: 0.4 }] },
        '75%': { opacity: 1, transform: [{ scale: 1.12 }] },
        '100%': { opacity: 1, transform: [{ scale: 1 }] },
    },
    animationDuration: 1800,
    animationTimingFunction: cubicBezier(0.2, 0.9, 0.3, 1.2),
    animationFillMode: 'both',
} as const;

export const MEDAL_SIZES = {
    old: { width: 150, height: 190 },
    new: { width: 160, height: 202 },
} as const;

export const BADGE = { size: 168, delayMs: 200 } as const;
