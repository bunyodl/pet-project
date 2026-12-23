import * as ProgressPrimitive from '@rn-primitives/progress';
import type * as React from 'react';
import { View } from 'react-native';
import Animated, {
    type EasingFunction,
    type EasingFunctionFactory,
    ReduceMotion,
    useAnimatedReaction,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withTiming,
} from 'react-native-reanimated';

import { PROGRESS_EASING } from '@/shared/config/kit/progress';
import { motion } from '@/shared/config/motion';
import { cn } from '@/shared/lib/class-names/cn';
import { clampPercent } from '@/shared/ui/clamp-percent';

type ProgressProps = Omit<React.ComponentProps<typeof View>, 'children'> & {
    value?: number | null;
    from?: number;
    duration?: number;
    delay?: number;
    easing?: EasingFunction | EasingFunctionFactory;
    className?: string;
    indicatorClassName?: string;
    indicatorStyle?: React.ComponentProps<typeof Animated.View>['style'];
};

function Progress({
    value,
    from,
    duration = motion.fast,
    delay = 0,
    easing = PROGRESS_EASING,
    className,
    indicatorClassName,
    indicatorStyle,
    ...props
}: ProgressProps) {
    const percent = clampPercent(value);
    const width = useSharedValue(from === undefined ? percent : clampPercent(from));

    useAnimatedReaction(
        () => percent,
        target => {
            const fill = withTiming(target, {
                duration,
                easing,
                reduceMotion: ReduceMotion.System,
            });
            width.set(delay > 0 ? withDelay(delay, fill, ReduceMotion.System) : fill);
        },
        [percent, duration, delay, easing],
    );

    const fillStyle = useAnimatedStyle(() => ({ width: `${width.get()}%` }));

    return (
        <ProgressPrimitive.Root asChild value={percent}>
            <View
                className={cn(
                    'bg-surface relative h-2.5 w-full overflow-hidden rounded-full',
                    className,
                )}
                {...props}
            >
                <Animated.View
                    className={cn('bg-primary h-full rounded-full', indicatorClassName)}
                    style={[fillStyle, indicatorStyle]}
                />
            </View>
        </ProgressPrimitive.Root>
    );
}

export type { ProgressProps };
export { Progress };
