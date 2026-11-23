import Animated from 'react-native-reanimated';

import {
    RESULT_CARD_MOTION,
    WIN_MOTION,
} from '@/views/onboarding/config/intro-3/notification-motion';
import { NotificationCard } from '@/views/onboarding/ui/intro-3/notification-card';

import { Text } from '@/shared/ui/text';

export function ResultNotification() {
    return (
        <NotificationCard
            motion={RESULT_CARD_MOTION}
            className="top-[250px] items-center"
            leading={
                <Animated.View
                    className="bg-win-bg size-9 items-center justify-center rounded-full"
                    style={WIN_MOTION}
                >
                    <Text className="text-win text-sm font-bold">W</Text>
                </Animated.View>
            }
            title="You called it! +20 XP"
            detail="Reyes by KO/TKO, Round 2 · Underdog bonus"
        />
    );
}
