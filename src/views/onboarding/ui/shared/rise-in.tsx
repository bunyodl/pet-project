import type { ReactNode } from 'react';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { RISE } from '@/views/onboarding/config/shared/rise-in';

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
