import { View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { PING_RING } from '@/views/onboarding/config/intro-2/intro-2-motion';

export function LiveDot() {
    const reduced = useReducedMotion();

    return (
        <View className="bg-live size-[7px] rounded-full">
            {reduced ? null : (
                <Animated.View
                    className="bg-live absolute inset-0 rounded-full"
                    style={PING_RING}
                />
            )}
        </View>
    );
}
