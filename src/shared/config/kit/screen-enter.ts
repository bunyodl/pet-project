export const SCREEN_ENTER = {
    animationName: {
        from: { opacity: 0, transform: [{ translateY: 10 }] },
        to: { opacity: 1, transform: [{ translateY: 0 }] },
    },
    animationDuration: 250,
    animationTimingFunction: 'ease-out',
    animationFillMode: 'both',
} as const;
