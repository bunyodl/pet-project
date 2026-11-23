import { Bell } from 'lucide-react-native';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import {
    BELL_MOTION,
    PICKS_CARD_MOTION,
} from '@/views/onboarding/config/intro-3/notification-motion';
import { NotificationCard } from '@/views/onboarding/ui/intro-3/notification-card';

import { Icon } from '@/shared/ui/icon';

export function PicksNotification() {
    return (
        <NotificationCard
            motion={PICKS_CARD_MOTION}
            className="top-[140px] items-start"
            leading={
                <View className="bg-primary size-9 items-center justify-center rounded-tl-[10px] rounded-tr-[4px] rounded-br-[10px] rounded-bl-[4px]">
                    <Animated.View
                        style={[{ transformOrigin: '50% 10%' }, BELL_MOTION]}
                    >
                        <Icon as={Bell} className="text-on-dark size-[18px]" />
                    </Animated.View>
                </View>
            }
            title="Picks are live: Gut Check 42"
            detail="11 bouts open. Who you got?"
        />
    );
}
