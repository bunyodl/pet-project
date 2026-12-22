import type { ReactNode } from 'react';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { POP_KEYFRAMES } from '../config/recap-header-config';

type PopInProps = {
    durationMs: number;
    delayMs: number;
    className?: string;
    children?: ReactNode;
};

export function PopIn({
    durationMs,
    delayMs,
    className,
    children,
}: PopInProps) {
    const reduced = useReducedMotion();

    return (
        <Animated.View
            className={className}
            style={
                reduced
                    ? undefined
                    : {
                          animationName: POP_KEYFRAMES,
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
