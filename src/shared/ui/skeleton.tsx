import type { ViewProps } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';

import { easing, motion } from '@/shared/config/motion';
import { useLoopAnimation } from '@/shared/hooks/use-loop-animation';
import { cn } from '@/shared/lib/class-names/cn';

const GLIMMER_LOW_OPACITY = 0.5;

function Skeleton({
    className,
    style,
    ...props
}: ViewProps & { className?: string }) {
    const opacity = useLoopAnimation({
        from: 1,
        to: GLIMMER_LOW_OPACITY,
        duration: motion.pulse / 2,
        easing: easing.pulse,
    });

    const glimmer = useAnimatedStyle(() => ({ opacity: opacity.get() }));

    return (
        <Animated.View
            aria-hidden
            style={[glimmer, style]}
            className={cn('bg-surface rounded-md', className)}
            {...props}
        />
    );
}

export { Skeleton };
