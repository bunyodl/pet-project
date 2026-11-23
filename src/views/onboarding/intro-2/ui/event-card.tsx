import { View } from 'react-native';

import {
    CARD_SHADOW_EVENT,
    EVENT_CARD,
} from '@/views/onboarding/intro-2/config/intro-2-motion';
import { FloatingCard } from '@/views/onboarding/intro-2/ui/floating-card';
import { LiveDot } from '@/views/onboarding/intro-2/ui/live-dot';

import { Text } from '@/shared/ui/text';

export function EventCard() {
    return (
        <FloatingCard
            motion={EVENT_CARD}
            placement="top-[130px] left-6 w-[230px]"
            className="bg-navy greyball-border gap-1.5 rounded-none p-3.5"
            shadow={CARD_SHADOW_EVENT}
        >
            <View className="flex-row items-center gap-1.5">
                <LiveDot />
                <Text className="text-on-dark-muted text-[11px]">
                    SAT, DEC 5
                </Text>
            </View>
            <Text className="text-on-dark text-[16px] font-semibold">
                Gut Check 42
            </Text>
            <Text className="text-on-dark-muted text-[12px]">
                Reyes vs. Okafor
            </Text>
        </FloatingCard>
    );
}
