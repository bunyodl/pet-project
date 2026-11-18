import * as ProgressPrimitive from '@rn-primitives/progress';
import type * as React from 'react';
import { View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    withTiming,
} from 'react-native-reanimated';

import { cn } from '@/shared/utils/cn';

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
        width: withTiming(`${percent}%`, { duration: 150 }),
    }));

    return (
        <ProgressPrimitive.Root asChild value={percent}>
            <View
                className={cn(
                    'bg-primary/20 relative h-2 w-full overflow-hidden rounded-full',
                    className,
                )}
                {...props}
            >
                <Animated.View
                    className={cn('bg-primary h-full', indicatorClassName)}
                    style={indicatorStyle}
                />
            </View>
        </ProgressPrimitive.Root>
    );
}

export type { ProgressProps };
export { Progress };
