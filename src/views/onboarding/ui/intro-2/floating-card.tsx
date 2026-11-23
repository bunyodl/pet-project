import type { ReactNode } from 'react';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import {
    FLOAT_RISE,
    type Intro2CardMotion,
    POP_EASING,
    POP_MS,
    POP_RISE,
    POP_SCALE_FROM,
} from '@/views/onboarding/config/intro-2/intro-2-motion';

import { cn } from '@/shared/lib/class-names/cn';

type FloatingCardProps = {
    motion: Intro2CardMotion;
    placement: string;
    className: string;
    shadow: string;
    children: ReactNode;
};

const float = (durationMs: number, delayMs: number) =>
    ({
        animationName: {
            '0%': { transform: [{ translateY: 0 }] },
            '50%': { transform: [{ translateY: -FLOAT_RISE }] },
            '100%': { transform: [{ translateY: 0 }] },
        },
        animationDuration: durationMs,
        animationDelay: delayMs,
        animationTimingFunction: 'ease-in-out',
        animationIterationCount: 'infinite',
    }) as const;

const pop = (rotation: string, delayMs: number) =>
    ({
        animationName: {
            from: {
                opacity: 0,
                transform: [
                    { translateY: POP_RISE },
                    { rotate: rotation },
                    { scale: POP_SCALE_FROM },
                ],
            },
            to: {
                opacity: 1,
                transform: [
                    { translateY: 0 },
                    { rotate: rotation },
                    { scale: 1 },
                ],
            },
        },
        animationDuration: POP_MS,
        animationDelay: delayMs,
        animationTimingFunction: POP_EASING,
        animationFillMode: 'both',
    }) as const;

export function FloatingCard({
    motion,
    placement,
    className,
    shadow,
    children,
}: FloatingCardProps) {
    const reduced = useReducedMotion();

    return (
        <Animated.View
            aria-hidden
            className={cn('absolute', placement)}
            style={
                reduced ? undefined : float(motion.floatMs, motion.floatDelayMs)
            }
        >
            <Animated.View
                className={className}
                style={[
                    { transform: [{ rotate: motion.rotation }] },
                    { boxShadow: shadow },
                    reduced
                        ? undefined
                        : pop(motion.rotation, motion.popDelayMs),
                ]}
            >
                {children}
            </Animated.View>
        </Animated.View>
    );
}
