import { useAnimatedProps, useAnimatedStyle } from 'react-native-reanimated';

import type { LaunchValues } from '@/views/launch/types/launch-values.type';

export function useLaunchStyles(values: LaunchValues) {
    const { dashOffset, fillOpacity, dropY, dropScale, zoomScale, zoomOpacity, coverOpacity } =
        values;

    return {
        coverStyle: useAnimatedStyle(() => ({ opacity: coverOpacity.value })),
        zoomStyle: useAnimatedStyle(() => ({
            opacity: zoomOpacity.value,
            transform: [{ scale: zoomScale.value }],
        })),
        dropStyle: useAnimatedStyle(() => ({
            transform: [{ translateY: dropY.value }, { scale: dropScale.value }],
        })),
        fillProps: useAnimatedProps(() => ({ opacity: fillOpacity.value })),
        outlineProps: useAnimatedProps(() => ({
            strokeDashoffset: dashOffset.value,
        })),
    };
}
