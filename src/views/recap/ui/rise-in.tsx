import type { ReactNode } from 'react';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { RISE_DURATION_MS, RISE_KEYFRAMES } from '../config/recap-motion';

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
            style={
                reduced
                    ? undefined
                    : {
                          animationName: RISE_KEYFRAMES,
                          animationDuration: RISE_DURATION_MS,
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
