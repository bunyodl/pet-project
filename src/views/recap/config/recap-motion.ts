export const RISE_KEYFRAMES = {
    from: { opacity: 0, transform: [{ translateY: 14 }] },
    to: { opacity: 1, transform: [{ translateY: 0 }] },
};

export const RISE_DURATION_MS = 500;

export const SECTION_DELAYS_MS = {
    earned: 500,
    level: 650,
    bouts: 800,
} as const;
