import Animated, { useReducedMotion } from 'react-native-reanimated';

export type FlashDot = { x: number; y: number; delayMs: number };

const LARGE_EVERY = 3;
const LARGE_SIZE = 6;
const SMALL_SIZE = 4;

const GLOW = '0 0 10px 3px rgba(255, 255, 255, 0.55)';

const FLASH = {
    animationName: {
        '0%': { opacity: 0, transform: [{ scale: 0.4 }] },
        '3%': { opacity: 1, transform: [{ scale: 1 }] },
        '9%': { opacity: 0, transform: [{ scale: 0.6 }] },
        '100%': { opacity: 0, transform: [{ scale: 0.4 }] },
    },
    animationDuration: 4000,
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
} as const;

export function FlashDots({ dots }: { dots: readonly FlashDot[] }) {
    const reduced = useReducedMotion();
    if (reduced) return null;

    return dots.map(({ x, y, delayMs }, index) => {
        const size = index % LARGE_EVERY === 0 ? LARGE_SIZE : SMALL_SIZE;
        return (
            <Animated.View
                key={`${x}-${y}`}
                aria-hidden
                className="bg-on-dark absolute rounded-full"
                style={[
                    {
                        left: x,
                        top: y,
                        width: size,
                        height: size,
                        opacity: 0,
                        boxShadow: GLOW,
                    },
                    { ...FLASH, animationDelay: delayMs },
                ]}
            />
        );
    });
}
