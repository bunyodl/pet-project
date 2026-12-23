import { View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import {
    BADGE_POP,
    CARD_SHADOW,
    RESULT_CARD,
} from '@/views/onboarding/config/intro-2/intro-2-motion';
import { FloatingCard } from '@/views/onboarding/ui/intro-2/floating-card';

import { Text } from '@/shared/ui/text';

export function ResultCard() {
    const reduced = useReducedMotion();

    return (
        <FloatingCard
            motion={RESULT_CARD}
            placement="top-[340px] left-10 w-[250px]"
            className="bg-background flex-row items-center gap-2.5 rounded-xl px-3.5 py-3"
            shadow={CARD_SHADOW}
        >
            <Animated.View style={reduced ? undefined : BADGE_POP}>
                <View className="bg-win-bg h-6 min-w-7 items-center justify-center rounded-xl">
                    <Text className="text-win text-micro font-bold">W</Text>
                </View>
            </Animated.View>
            <Text className="text-ink text-[13px] font-medium">Lindqvist · Submission · R2</Text>
        </FloatingCard>
    );
}
