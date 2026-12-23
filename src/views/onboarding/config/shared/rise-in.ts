export const RISE = {
    animationName: {
        from: { opacity: 0, transform: [{ translateY: 16 }] },
        to: { opacity: 1, transform: [{ translateY: 0 }] },
    },
    animationDuration: 600,
    animationTimingFunction: 'ease-out',
    animationFillMode: 'both',
} as const;
