export const PODIUM_SLOTS = [
    {
        height: 132,
        avatarClassName: 'size-17',
        ringClassName: 'border-gold-border',
        blockClassName: 'bg-gold-border',
    },
    {
        height: 104,
        avatarClassName: 'size-14',
        ringClassName: 'border-[oklch(0.78_0.01_264)]',
        blockClassName: 'bg-[oklch(0.78_0.01_264)]',
    },
    {
        height: 88,
        avatarClassName: 'size-14',
        ringClassName: 'border-[oklch(0.62_0.1_50)]',
        blockClassName: 'bg-[oklch(0.62_0.1_50)]',
    },
] as const;

export const PODIUM_DISPLAY_ORDER = [1, 0, 2] as const;

const RISE_MS = 500;
const RISE_FIRST_DELAY_MS = 100;
const RISE_STEP_MS = 150;
const RISE_OFFSET = 20;

export function riseMotion(order: number) {
    return {
        animationName: {
            from: { opacity: 0, transform: [{ translateY: RISE_OFFSET }] },
            to: { opacity: 1, transform: [{ translateY: 0 }] },
        },
        animationDuration: RISE_MS,
        animationDelay: RISE_FIRST_DELAY_MS + order * RISE_STEP_MS,
        animationTimingFunction: 'ease-out',
        animationFillMode: 'backwards',
    } as const;
}
