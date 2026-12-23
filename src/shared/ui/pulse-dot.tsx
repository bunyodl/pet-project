import { View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion } from 'react-native-reanimated';

import { RIPPLE } from '@/shared/config/kit/pulse-dot';
import { easing, motion, pulseLowOpacity } from '@/shared/config/motion';
import { useLoopAnimation } from '@/shared/hooks/use-loop-animation';
import { cn } from '@/shared/lib/class-names/cn';

const DOT = 'rounded-pill bg-live size-1.5';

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
