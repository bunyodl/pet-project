import { View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';

import { easing, motion } from '@/shared/config/motion';
import { useLoopAnimation } from '@/shared/hooks/use-loop-animation';

import {
    GLIMMER_LOW_OPACITY,
    SKELETON_ROW_COUNT,
} from '../config/search-glimmer';

const ROWS = Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => index);

export function SearchSkeleton() {
    const opacity = useLoopAnimation({
        from: 1,
        to: GLIMMER_LOW_OPACITY,
        duration: motion.pulse / 2,
        easing: easing.pulse,
    });
    const glimmer = useAnimatedStyle(() => ({ opacity: opacity.get() }));

    return (
        <Animated.View
            aria-busy
            aria-label="Loading results"
            style={glimmer}
            className="gap-4.5 px-4 pt-6"
        >
            {ROWS.map(row => (
                <View key={row} className="flex-row items-center gap-3.5">
                    <View className="bg-divider size-12 rounded-full" />
                    <View className="flex-1 gap-2">
                        <View className="bg-divider rounded-pill h-3.5 w-3/5" />
                        <View className="bg-surface rounded-pill h-3 w-2/5" />
                    </View>
                </View>
            ))}
        </Animated.View>
    );
}
