import type { NotificationSettings } from '@/shared/api/mock/notification-settings/notification-settings';
import { readNotificationSettings } from '@/shared/api/mock/notification-settings/notification-settings-store';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

export async function getNotificationSettings(
    ownerId: string,
): Promise<NotificationSettings> {
    if (getFeatureSource('pushNotifications') === 'mock') {
        return withLatency(await readNotificationSettings(ownerId));
    }
    throw new Error('Notification settings have no API yet.');
}
