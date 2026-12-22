import { router } from 'expo-router';
import { useEffect, useState } from 'react';

import { expoNotificationsPort } from '@/features/push-notifications/api/expo-notifications-port';
import { syncPushRegistration } from '@/features/push-notifications/api/push-registrar';
import {
    createSeenNotifications,
    startPushListeners,
} from '@/features/push-notifications/model/push-listeners';
import { showForegroundNotification } from '@/features/push-notifications/model/show-foreground-notification';

import type { PredictionSettings } from '@/shared/api/mock/prediction-settings/prediction-settings';
import { routes } from '@/shared/config/routes';
import { useFeature } from '@/shared/hooks/use-feature';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

const GUEST_SETTINGS_OWNER = 'guest';

export function usePushNotifications(
    predictionSettings: PredictionSettings,
): void {
    const { enabled } = useFeature('pushNotifications');
    const { data: user } = useGetCurrentUser({ enabled });
    const userId = user === undefined ? undefined : (user?.id ?? null);
    const [seen] = useState(createSeenNotifications);

    useEffect(() => {
        if (!enabled) return;
        const settingsOwner = userId ?? GUEST_SETTINGS_OWNER;
        return startPushListeners(
            expoNotificationsPort,
            {
                onForeground: message => {
                    void showForegroundNotification(
                        message,
                        settingsOwner,
                        predictionSettings,
                    );
                },
                onOpen: path => {
                    router.navigate(routes.fromPath(path ?? routes.home));
                },
            },
            seen,
        );
    }, [enabled, predictionSettings, seen, userId]);

    useEffect(() => {
        if (enabled && userId !== undefined) {
            void syncPushRegistration(userId);
        }
    }, [enabled, userId]);
}
