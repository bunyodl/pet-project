import { View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { PING } from '@/views/onboarding/intro-2/config/intro-2-motion';

const RING = {
    animationName: {
        from: { opacity: PING.opacityFrom, transform: [{ scale: 1 }] },
        to: { opacity: 0, transform: [{ scale: PING.scaleTo }] },
    },
    animationDuration: PING.durationMs,
    animationDelay: PING.delayMs,
    animationTimingFunction: 'ease-out',
    animationIterationCount: 'infinite',
} as const;

export function LiveDot() {
    const reduced = useReducedMotion();

    return (
        <View className="bg-live size-[7px] rounded-full">
            {reduced ? null : (
                <Animated.View
                    className="bg-live absolute inset-0 rounded-full"
                    style={RING}
                />
            )}
        </View>
    );
}
