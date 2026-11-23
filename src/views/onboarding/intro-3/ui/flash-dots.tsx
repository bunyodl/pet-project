import Animated, { useReducedMotion } from 'react-native-reanimated';

import { FLASH } from '@/views/onboarding/intro-3/config/intro-3-motion';

export type FlashDot = { x: number; y: number; delayMs: number };

const SIZE = 5;
const GLOW = '0 0 10px 3px rgba(255, 255, 255, 0.6)';

export function FlashDots({ dots }: { dots: readonly FlashDot[] }) {
    const reduced = useReducedMotion();
    if (reduced) return null;

    return dots.map(({ x, y, delayMs }) => (
        <Animated.View
            key={`${x}-${y}`}
            aria-hidden
            className="bg-on-dark absolute rounded-full"
            style={[
                {
                    left: x,
                    top: y,
                    width: SIZE,
                    height: SIZE,
                    opacity: 0,
                    boxShadow: GLOW,
                },
                { ...FLASH, animationDelay: delayMs },
            ]}
        />
    ));
}
