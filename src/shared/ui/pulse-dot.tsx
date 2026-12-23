import Animated, { useAnimatedStyle } from 'react-native-reanimated';

import { easing, motion, pulseLowOpacity } from '@/shared/config/motion';
import { useLoopAnimation } from '@/shared/hooks/use-loop-animation';
import { cn } from '@/shared/lib/class-names/cn';

interface PulseDotProps {
    className?: string;
}

function PulseDot({ className }: PulseDotProps) {
    const opacity = useLoopAnimation({
        from: 1,
        to: pulseLowOpacity,
        duration: motion.pulse / 2,
        easing: easing.pulse,
    });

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
