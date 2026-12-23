import * as Haptics from 'expo-haptics';
import { useEffect, useEffectEvent } from 'react';

import { type useLevelUpWatch, useMarkLevelSeen } from '@/features/prediction-recap';

type LevelUpWatch = ReturnType<typeof useLevelUpWatch>;

export function useLevelUpMomentEffects(
    { scope, current, firstRun, moment }: LevelUpWatch,
    vibration: boolean,
) {
    const markLevelSeen = useMarkLevelSeen();
    const storeFirstLevel = useEffectEvent(() => {
        if (scope && current) {
            void markLevelSeen(scope, current);
        }
    });
    const buzz = useEffectEvent(() => {
        if (vibration) {
            void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
    });

    useEffect(() => {
        if (firstRun) {
            storeFirstLevel();
        } else if (moment !== 'none') {
            buzz();
        }
    }, [firstRun, moment]);
}
