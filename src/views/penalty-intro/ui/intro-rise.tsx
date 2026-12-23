import type { ReactNode } from 'react';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { RISE, RISE_MS } from '../config/intro-motion';

interface IntroRiseProps {
    delayMs: number;
    className?: string;
    children: ReactNode;
}

export function IntroRise({ delayMs, className, children }: IntroRiseProps) {
    const reduced = useReducedMotion();

    return (
        <Animated.View
            className={className}
            style={
                reduced
                    ? undefined
                    : {
                          animationName: RISE,
                          animationDuration: RISE_MS,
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
