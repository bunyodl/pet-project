import type { ReactNode } from 'react';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import {
    cardFloat,
    cardPop,
    type Intro2CardMotion,
} from '@/views/onboarding/config/intro-2/intro-2-motion';

import { cn } from '@/shared/lib/class-names/cn';

interface FloatingCardProps {
    motion: Intro2CardMotion;
    placement: string;
    className: string;
    shadow: string;
    children: ReactNode;
}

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
            style={reduced ? undefined : cardFloat(motion.floatMs, motion.floatDelayMs)}
        >
            <Animated.View
                className={className}
                style={[
                    { transform: [{ rotate: motion.rotation }] },
                    { boxShadow: shadow },
                    reduced ? undefined : cardPop(motion.rotation, motion.popDelayMs),
                ]}
            >
                {children}
            </Animated.View>
        </Animated.View>
    );
}
