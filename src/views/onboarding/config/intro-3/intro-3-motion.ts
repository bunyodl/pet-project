import { BRAND_BLUE, WHITE } from '@/views/onboarding/config/shared/onboarding-style';
import type { FlashDot } from '@/views/onboarding/ui/shared/flash-dots';
import type { SweepBeamsConfig } from '@/views/onboarding/ui/shared/sweep-beams';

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

export const FLASH_DOTS: readonly FlashDot[] = FLASH_POINTS.map(([x, y, delayMs]) => ({
    x,
    y,
    delayMs,
    size: FLASH_SIZE,
}));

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
