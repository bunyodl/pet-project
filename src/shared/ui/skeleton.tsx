import type { ViewProps } from 'react-native';
import Animated, { Easing, useAnimatedStyle } from 'react-native-reanimated';

import { useLoopAnimation } from '@/shared/hooks/use-loop-animation';
import { cn } from '@/shared/lib/class-names/cn';

// Tailwind `animate-pulse`: opacity 1 → 0.5 → 1 over 2s, ease-in-out curve.
const PULSE_EASING = Easing.bezier(0.4, 0, 0.6, 1);

function Skeleton({
    className,
    style,
    ...props
}: ViewProps & { className?: string }) {
    const opacity = useLoopAnimation({
        from: 1,
        to: 0.5,
        duration: 1000,
        easing: PULSE_EASING,
    });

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
