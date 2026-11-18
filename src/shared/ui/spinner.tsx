import { LoaderCircle } from 'lucide-react-native';
import { useEffect } from 'react';
import Animated, {
    cancelAnimation,
    Easing,
    ReduceMotion,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from 'react-native-reanimated';

import { Icon } from '@/shared/ui/icon';
import { cn } from '@/shared/utils/cn';

type SpinnerProps = {
    className?: string;
    size?: number;
    color?: string;
};

function Spinner({ className, size, color }: SpinnerProps) {
    const angle = useSharedValue(0);

    useEffect(() => {
        angle.set(
            withRepeat(
                withTiming(360, {
                    duration: 1000,
                    easing: Easing.linear,
                    reduceMotion: ReduceMotion.System,
                }),
                -1,
                false,
                undefined,
                ReduceMotion.System,
            ),
        );
        return () => cancelAnimation(angle);
    }, [angle]);

    const style = useAnimatedStyle(() => ({
        transform: [{ rotate: `${angle.get()}deg` }],
    }));

    const iconClass = cn('size-4', className);

    // The wrapper has the icon's size, so it neither stretches across its
    // parent nor spins around the middle of it.
    return (
        <Animated.View
            role="status"
            aria-label="Loading"
            style={[
                style,
                size === undefined ? null : { width: size, height: size },
            ]}
            className={iconClass}
        >
            <Icon
                as={LoaderCircle}
                size={size}
                color={color}
                className={iconClass}
            />
        </Animated.View>
    );
}

export { Spinner };
