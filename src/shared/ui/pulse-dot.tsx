import { View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion } from 'react-native-reanimated';

import { easing, motion, pulseLowOpacity } from '@/shared/config/motion';
import { useLoopAnimation } from '@/shared/hooks/use-loop-animation';
import { cn } from '@/shared/lib/class-names/cn';

const DOT = 'rounded-pill bg-live size-1.5';

const RIPPLE = {
    animationName: {
        from: { opacity: 0.7, transform: [{ scale: 1 }] },
        to: { opacity: 0, transform: [{ scale: 2.6 }] },
    },
    animationDuration: motion.pulse,
    animationTimingFunction: 'ease-out',
    animationIterationCount: 'infinite',
} as const;

interface PulseDotProps {
    variant?: 'pulse' | 'ripple';
    className?: string;
}

function BlinkingDot({ className }: { className?: string }) {
    const opacity = useLoopAnimation({
        from: 1,
        to: pulseLowOpacity,
        duration: motion.pulse / 2,
        easing: easing.pulse,
    });

    const pulse = useAnimatedStyle(() => ({ opacity: opacity.get() }));

    return <Animated.View aria-hidden style={pulse} className={cn(DOT, className)} />;
}

function RippleDot({ className }: { className?: string }) {
    const reducedMotion = useReducedMotion();

    return (
        <View aria-hidden className={cn(DOT, className)}>
            {reducedMotion ? null : (
                <Animated.View style={RIPPLE} className={cn(DOT, className, 'absolute')} />
            )}
        </View>
    );
}

function PulseDot({ variant = 'pulse', className }: PulseDotProps) {
    return variant === 'ripple' ? (
        <RippleDot className={className} />
    ) : (
        <BlinkingDot className={className} />
    );
}

export type { PulseDotProps };
export { PulseDot };
