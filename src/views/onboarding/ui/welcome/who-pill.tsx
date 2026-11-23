import Animated, { useReducedMotion } from 'react-native-reanimated';

import { PULSE } from '@/views/onboarding/config/welcome/welcome-scene';

import { Text } from '@/shared/ui/text';

export function WhoPill() {
    const reduced = useReducedMotion();

    return (
        <Animated.View
            className="bg-on-dark-fill absolute top-[104px] left-1/2 -ml-[50px] w-[100px] items-center rounded-full py-1.5"
            style={reduced ? undefined : PULSE}
        >
            <Text className="text-tab-label text-on-dark/85 font-bold tracking-[0.8px]">
                WHO YOU GOT?
            </Text>
        </Animated.View>
    );
}
