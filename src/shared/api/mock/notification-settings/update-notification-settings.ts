import type { NotificationSettings } from '@/shared/api/mock/notification-settings/notification-settings';
import {
    readNotificationSettings,
    writeNotificationSettings,
} from '@/shared/api/mock/notification-settings/notification-settings-store';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

export async function updateNotificationSettings(
    ownerId: string,
    patch: Partial<NotificationSettings>,
): Promise<NotificationSettings> {
    if (getFeatureSource('pushNotifications') !== 'mock') {
        throw new Error('Notification settings have no API yet.');
    }
    const next = { ...(await readNotificationSettings(ownerId)), ...patch };
    await writeNotificationSettings(ownerId, next);
    return withLatency(next);
}
