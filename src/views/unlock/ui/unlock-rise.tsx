import type { ReactNode } from 'react';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { RISE, RISE_MS } from '../config/unlock-motion';

interface UnlockRiseProps {
    delayMs: number;
    className?: string;
    children: ReactNode;
}

export function UnlockRise({ delayMs, className, children }: UnlockRiseProps) {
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
