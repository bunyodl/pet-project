import { useEffect } from 'react';
import Animated, {
    cancelAnimation,
    ReduceMotion,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from 'react-native-reanimated';

import { easing, motion, pulseLowOpacity } from '@/shared/config/motion';
import { cn } from '@/shared/utils/cn';

type PulseDotProps = {
    className?: string;
};

function PulseDot({ className }: PulseDotProps) {
    const opacity = useSharedValue(1);

    useEffect(() => {
        opacity.set(
            withRepeat(
                withTiming(pulseLowOpacity, {
                    duration: motion.pulse / 2,
                    easing: easing.pulse,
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
            style={pulse}
            className={cn('rounded-pill bg-live size-1.5', className)}
        />
    );
}

export type { PulseDotProps };
export { PulseDot };
