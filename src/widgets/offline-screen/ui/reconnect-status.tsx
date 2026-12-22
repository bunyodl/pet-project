import { View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';

import { easing, pulseLowOpacity } from '@/shared/config/motion';
import { useLoopAnimation } from '@/shared/hooks/use-loop-animation';
import { Text } from '@/shared/ui/text';

import { RECONNECT_PULSE_HALF_MS } from '../config/offline-screen-config';

export function ReconnectStatus() {
    const opacity = useLoopAnimation({
        from: 1,
        to: pulseLowOpacity,
        duration: RECONNECT_PULSE_HALF_MS,
        easing: easing.pulse,
    });
    const pulse = useAnimatedStyle(() => ({ opacity: opacity.get() }));

    return (
        <View className="mt-3.5 flex-row items-center gap-1.5">
            <Animated.View
                aria-hidden
                style={pulse}
                className="rounded-pill bg-text-muted size-[7px]"
            />
            <Text className="text-caption text-text-muted">
                Reconnects automatically
            </Text>
        </View>
    );
}
