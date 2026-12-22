export const POP_KEYFRAMES = {
    '0%': { opacity: 0, transform: [{ scale: 0.6 }] },
    '70%': { opacity: 1, transform: [{ scale: 1.08 }] },
    '100%': { opacity: 1, transform: [{ scale: 1 }] },
};

export const NUMBER_POP = { durationMs: 600, delaysMs: [200, 450] } as const;

export const DOT_POP = { durationMs: 400, delayMs: 600, stepMs: 80 } as const;

export const XP_NUMBER_CLASS =
    'text-[34px] leading-none text-[oklch(0.86_0.13_150)]';
