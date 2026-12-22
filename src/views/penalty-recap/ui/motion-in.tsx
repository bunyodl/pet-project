import type { ReactNode } from 'react';
import type { CSSAnimationKeyframes } from 'react-native-reanimated';
import Animated, { useReducedMotion } from 'react-native-reanimated';

type MotionInProps = {
    keyframes: CSSAnimationKeyframes;
    durationMs: number;
    delayMs: number;
    className?: string;
    children: ReactNode;
};

export function MotionIn({
    keyframes,
    durationMs,
    delayMs,
    className,
    children,
}: MotionInProps) {
    const reduced = useReducedMotion();

    return (
        <Animated.View
            className={className}
            style={
                reduced
                    ? undefined
                    : {
                          animationName: keyframes,
                          animationDuration: durationMs,
                          animationDelay: delayMs,
                          animationTimingFunction: 'ease-out',
                          animationFillMode: 'both',
                      }
            }
        >
            {children}
        </Animated.View>
    );
}
