import { useEffect } from 'react';
import {
    cancelAnimation,
    Easing,
    type EasingFunction,
    type EasingFunctionFactory,
    useReducedMotion,
    useSharedValue,
    withDelay,
    withRepeat,
    withTiming,
} from 'react-native-reanimated';

type LoopAnimationOptions = {
    from: number;
    to: number;
    duration: number;
    reverse?: boolean;
    easing?: EasingFunction | EasingFunctionFactory;
    delay?: number;
};

// A shared value that loops from `from` to `to` forever; it stays at `from` with reduced motion.
export function useLoopAnimation({
    from,
    to,
    duration,
    reverse = true,
    easing = Easing.linear,
    delay = 0,
}: LoopAnimationOptions) {
    const value = useSharedValue(from);
    const reducedMotion = useReducedMotion();

    useEffect(() => {
        if (reducedMotion) return;
        const loop = withRepeat(
            withTiming(to, { duration, easing }),
            -1,
            reverse,
        );
        value.set(delay > 0 ? withDelay(delay, loop) : loop);
        return () => {
            cancelAnimation(value);
            value.set(from);
        };
    }, [value, reducedMotion, from, to, duration, reverse, easing, delay]);

    return value;
}
