import { View } from 'react-native';

import {
    CARD_SHADOW,
    FIGHTER_CARD,
} from '@/views/onboarding/config/intro-2/intro-2-motion';
import { FloatingCard } from '@/views/onboarding/ui/intro-2/floating-card';

import { Text } from '@/shared/ui/text';

export function FighterCard() {
    return (
        <FloatingCard
            motion={FIGHTER_CARD}
            placement="top-[230px] right-[22px] w-[190px]"
            className="bg-background flex-row items-center gap-2.5 rounded-xl p-3.5"
            shadow={CARD_SHADOW}
        >
            <View className="bg-primary-tint size-10 items-center justify-center rounded-full">
                <Text className="text-primary text-[14px] font-semibold">
                    AN
                </Text>
            </View>
            <View>
                <Text className="text-ink text-[14px] font-semibold">
                    A. Nurlanova
                </Text>
                <Text className="font-display text-ink text-[13px]">7-0-0</Text>
            </View>
        </FloatingCard>
    );
}
