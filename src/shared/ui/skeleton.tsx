import { useEffect } from 'react';
import type { ViewProps } from 'react-native';
import Animated, {
    cancelAnimation,
    Easing,
    ReduceMotion,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from 'react-native-reanimated';

import { cn } from '@/shared/lib/class-names/cn';

// Tailwind `animate-pulse`: opacity 1 → 0.5 → 1 over 2s, ease-in-out curve.
const PULSE_EASING = Easing.bezier(0.4, 0, 0.6, 1);

function Skeleton({
    className,
    style,
    ...props
}: ViewProps & { className?: string }) {
    const opacity = useSharedValue(1);

    useEffect(() => {
        opacity.set(
            withRepeat(
                withTiming(0.5, {
                    duration: 1000,
                    easing: PULSE_EASING,
                    reduceMotion: ReduceMotion.System,
                }),
                -1,
                true,
                undefined,
                ReduceMotion.System,
            ),
        );
        return () => cancelAnimation(opacity);
    }, [opacity]);

    const pulse = useAnimatedStyle(() => ({ opacity: opacity.get() }));

    return (
        <Animated.View
            aria-hidden
            style={[pulse, style]}
            className={cn('bg-surface rounded-md', className)}
            {...props}
        />
    );
}

export { Skeleton };
