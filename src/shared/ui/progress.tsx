import * as ProgressPrimitive from '@rn-primitives/progress';
import type * as React from 'react';
import { View } from 'react-native';
import Animated, {
    ReduceMotion,
    useAnimatedStyle,
    withTiming,
} from 'react-native-reanimated';

import { motion } from '@/shared/config/motion';
import { cn } from '@/shared/lib/class-names/cn';

type ProgressProps = Omit<React.ComponentProps<typeof View>, 'children'> & {
    value?: number | null;
    className?: string;
    indicatorClassName?: string;
};

function Progress({
    value,
    className,
    indicatorClassName,
    ...props
}: ProgressProps) {
    const percent = Math.min(100, Math.max(0, value ?? 0));
    const indicatorStyle = useAnimatedStyle(() => ({
        width: withTiming(`${percent}%`, {
            duration: motion.fast,
            reduceMotion: ReduceMotion.System,
        }),
    }));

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
                    className={cn(
                        'bg-primary h-full rounded-full',
                        indicatorClassName,
                    )}
                    style={indicatorStyle}
                />
            </View>
        </ProgressPrimitive.Root>
    );
}

export type { ProgressProps };
export { Progress };
