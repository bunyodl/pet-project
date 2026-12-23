const GROW_MS = 600;

function growFrom(transformOrigin: 'left' | 'center' | 'right') {
    return {
        transformOrigin,
        animationName: { from: { transform: [{ scaleX: 0 }] }, to: { transform: [{ scaleX: 1 }] } },
        animationDuration: GROW_MS,
        animationTimingFunction: 'ease-out',
        animationFillMode: 'both',
    } as const;
}

export const GROW = { left: growFrom('left'), draw: growFrom('center'), right: growFrom('right') };
