import { LoaderCircle } from 'lucide-react-native';
import Animated, { Easing, useAnimatedStyle } from 'react-native-reanimated';

import { useLoopAnimation } from '@/shared/hooks/use-loop-animation';
import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';

const SPINNER_MS = 1000;

type SpinnerProps = {
    className?: string;
    size?: number;
    color?: string;
};

function Spinner({ className, size, color }: SpinnerProps) {
    const angle = useLoopAnimation({
        from: 0,
        to: 360,
        duration: SPINNER_MS,
        reverse: false,
        easing: Easing.linear,
    });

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
