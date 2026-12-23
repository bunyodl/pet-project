import type { ReactNode } from 'react';
import Animated, { useReducedMotion } from 'react-native-reanimated';

const RISE = {
    animationName: {
        from: { opacity: 0, transform: [{ translateY: 16 }] },
        to: { opacity: 1, transform: [{ translateY: 0 }] },
    },
    animationDuration: 600,
    animationTimingFunction: 'ease-out',
    animationFillMode: 'both',
} as const;

interface RiseInProps {
    delayMs: number;
    className?: string;
    children: ReactNode;
}

export function RiseIn({ delayMs, className, children }: RiseInProps) {
    const reduced = useReducedMotion();

    return (
        <Animated.View
            className={className}
            style={reduced ? undefined : { ...RISE, animationDelay: delayMs }}
        >
            {children}
        </Animated.View>
    );
}
