import { View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { Text } from '@/shared/ui/text';

import { COUNT_IN, RING } from '../config/unlock-motion';
import { LevelRing } from './level-ring';

export function LevelStage({ level }: { level: number }) {
    const reduced = useReducedMotion();

    return (
        <View
            className="items-center justify-center"
            style={{ width: RING.size, height: RING.size }}
        >
            <LevelRing />
            <Animated.View className="items-center" style={reduced ? undefined : COUNT_IN}>
                <Text className="text-body-sm text-on-dark-muted font-semibold">LEVEL</Text>
                <Text className="font-display text-on-dark text-[84px] leading-none">
                    {String(level)}
                </Text>
            </Animated.View>
        </View>
    );
}
