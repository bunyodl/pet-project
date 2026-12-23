import { BRAND_BLUE, WHITE } from '@/views/onboarding/config/shared/onboarding-style';
import type { SweepBeamsConfig } from '@/views/onboarding/ui/shared/sweep-beams';

export const SWEEP_BEAMS: SweepBeamsConfig = {
    width: 150,
    height: 470,
    top: -40,
    edgeOffset: 40,
    durationMs: 6000,
    left: { color: BRAND_BLUE, opacity: 0.16, fromDeg: -10, toDeg: 6 },
    right: { color: WHITE, opacity: 0.08, fromDeg: 10, toDeg: -6 },
};

export const FLOOR = {
    width: 290,
    height: 110,
    viewBox: '0 0 350 350',
    perspective: 600,
    tilt: '64deg',
    outer: '102,4 248,4 346,102 346,248 248,346 102,346 4,248 4,102',
    inner: '125,60 225,60 290,125 290,225 225,290 125,290 60,225 60,125',
} as const;

export const GLOW = { width: 220, height: 30, opacity: 0.45 } as const;

export const FIGHTERS = {
    left: { body: BRAND_BLUE, gloves: WHITE },
    right: { body: '#E8ECF7', gloves: '#ED6161' },
} as const;

const BOB_MS = 1800;
const bob = (mirror: readonly { scaleX: number }[]) =>
    ({
        animationName: {
            '0%': { transform: [...mirror, { translateY: 0 }] },
            '50%': { transform: [...mirror, { translateY: -5 }] },
            '100%': { transform: [...mirror, { translateY: 0 }] },
        },
        animationDuration: BOB_MS,
        animationTimingFunction: 'ease-in-out',
        animationIterationCount: 'infinite',
    }) as const;

export const MIRROR = [{ scaleX: -1 }] as const;
export const BOB_LEFT = bob([]);
export const BOB_RIGHT = { ...bob(MIRROR), animationDelay: BOB_MS / 2 };

export const PULSE = {
    animationName: {
        '0%': { opacity: 1 },
        '50%': { opacity: 0.55 },
        '100%': { opacity: 1 },
    },
    animationDuration: 2400,
    animationTimingFunction: 'ease-in-out',
    animationIterationCount: 'infinite',
} as const;

export const PLACEMENT = {
    left: 'left-[92px]',
    right: 'right-[92px]',
} as const;

export const GLOW_GRADIENT_ID = 'welcome-floor-glow';

export const FLOOR_TRANSFORM = [{ perspective: FLOOR.perspective }, { rotateX: FLOOR.tilt }];
