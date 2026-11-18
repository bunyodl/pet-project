import { usePathname } from 'expo-router';
import { useEffect, useRef } from 'react';
import Animated, {
    Easing,
    ReduceMotion,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Web NextTopLoader defaults: start at 8%, 200 ms steps, CSS `ease`.
const START = 0.08;
const timing = {
    duration: 200,
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    reduceMotion: ReduceMotion.System,
};

/** 3px bar over the header that runs once on every path change. */
export function NavigationProgress() {
    const pathname = usePathname();
    const previousPath = useRef(pathname);
    const insets = useSafeAreaInsets();
    const progress = useSharedValue(0);
    const opacity = useSharedValue(0);

    useEffect(() => {
        if (previousPath.current === pathname) return;
        previousPath.current = pathname;
        progress.set(START);
        opacity.set(1);
        progress.set(withTiming(1, timing));
        opacity.set(
            withDelay(
                timing.duration,
                withTiming(0, timing),
                ReduceMotion.System,
            ),
        );
    }, [pathname, progress, opacity]);

    const barStyle = useAnimatedStyle(() => ({
        width: `${progress.get() * 100}%`,
        opacity: opacity.get(),
    }));

    return (
        <Animated.View
            pointerEvents="none"
            aria-hidden
            importantForAccessibility="no-hide-descendants"
            className="bg-primary absolute left-0 z-20 h-[3px]"
            style={[{ top: insets.top }, barStyle]}
        />
    );
}
