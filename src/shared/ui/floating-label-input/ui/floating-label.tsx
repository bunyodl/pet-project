import { useEffect } from 'react';
import Animated, {
    Easing,
    interpolate,
    ReduceMotion,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

import { cn } from '@/shared/lib/class-names/cn';

type FloatingLabelProps = {
    label: string;
    isFloating: boolean;
    notFloatingPosition?: 'center' | 'top';
    isFocused?: boolean;
    hasError?: boolean;
};

// Field height 56 (`h-14`) minus label line height 20, halved: web's
// `top-1/2 -translate-y-1/2`, as a number Reanimated can interpolate.
const CENTER_TOP = 18;
const TOP_TOP = 16;
const FLOATING_TOP = -8;

export function FloatingLabel({
    label,
    isFloating,
    notFloatingPosition = 'center',
    isFocused = false,
    hasError = false,
}: FloatingLabelProps) {
    const progress = useSharedValue(isFloating ? 1 : 0);

    useEffect(() => {
        progress.set(
            withTiming(isFloating ? 1 : 0, {
                duration: 200,
                easing: Easing.inOut(Easing.ease),
                reduceMotion: ReduceMotion.System,
            }),
        );
    }, [isFloating, progress]);

    const restTop = notFloatingPosition === 'center' ? CENTER_TOP : TOP_TOP;
    const style = useAnimatedStyle(() => {
        const p = progress.get();
        return {
            top: interpolate(p, [0, 1], [restTop, FLOATING_TOP]),
            fontSize: interpolate(p, [0, 1], [14, 12]),
            lineHeight: interpolate(p, [0, 1], [20, 16]),
            letterSpacing: interpolate(p, [0, 1], [0.28, 0.24]),
            paddingHorizontal: interpolate(p, [0, 1], [0, 4]),
        };
    });

    return (
        <Animated.Text
            pointerEvents="none"
            numberOfLines={1}
            style={style}
            className={cn(
                'bg-background absolute left-6 z-10',
                isFloating ? 'font-normal' : 'font-medium',
                hasError
                    ? 'text-destructive'
                    : isFocused
                      ? 'text-primary'
                      : 'text-dust',
            )}
        >
            {label}
        </Animated.Text>
    );
}
