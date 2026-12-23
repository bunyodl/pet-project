import { usePathname } from 'expo-router';
import { useEffect, useRef } from 'react';
import Animated, {
    ReduceMotion,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { START, TIMING } from '../config/navigation-progress-config';

export function NavigationProgress() {
    const pathname = usePathname();
    const previousPath = useRef(pathname);
    const insets = useSafeAreaInsets();
    const progress = useSharedValue(0);
    const opacity = useSharedValue(0);

    useEffect(() => {
        if (previousPath.current === pathname) {
            return;
        }
        previousPath.current = pathname;
        progress.set(START);
        opacity.set(1);
        progress.set(withTiming(1, TIMING));
        opacity.set(withDelay(TIMING.duration, withTiming(0, TIMING), ReduceMotion.System));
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
