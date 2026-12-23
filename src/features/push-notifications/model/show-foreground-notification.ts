import { router } from 'expo-router';
import Bell from 'lucide-react-native/icons/bell';
import { AppState } from 'react-native';

import { isAllowedBySettings } from '@/features/push-notifications/lib/notification-category';
import { resolveNotificationPath } from '@/features/push-notifications/lib/notification-path';
import type { PushMessage } from '@/features/push-notifications/types/push-notifications.type';

import { readNotificationSettings } from '@/shared/api/mock/notification-settings/notification-settings-store';
import type { PredictionSettings } from '@/shared/api/mock/prediction-settings/prediction-settings';
import { routes } from '@/shared/config/routes';
import { showToast } from '@/shared/ui/show-toast';

export async function showForegroundNotification(
    message: PushMessage,
    settingsOwnerId: string,
    predictionSettings: PredictionSettings,
): Promise<void> {
    const text = [message.title, message.body].filter(Boolean).join('\n');
    if (AppState.currentState !== 'active' || text === '') {
        return;
    }
    const settings = await readNotificationSettings(settingsOwnerId);
    if (!isAllowedBySettings(message.data, settings, predictionSettings)) {
        return;
    }
    const path = resolveNotificationPath(message.data);
    showToast({
        message: text,
        icon: Bell,
        action: path
            ? {
                  label: 'View',
                  onPress: () => router.navigate(routes.fromPath(path)),
              }
            : undefined,
    });
}
