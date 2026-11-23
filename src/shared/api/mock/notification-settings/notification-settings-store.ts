import AsyncStorage from '@react-native-async-storage/async-storage';

import type { NotificationSettings } from '@/shared/api/mock/notification-settings/notification-settings';
import { notificationSettingsData } from '@/shared/api/mock/notification-settings/notification-settings-data';
import { reportError } from '@/shared/lib/error-reporter';

const KEY_PREFIX = 'greyball.notification-settings.';

function storageKey(ownerId: string): string {
    return `${KEY_PREFIX}${ownerId}`;
}

function isStoredSettings(
    value: unknown,
): value is Partial<NotificationSettings> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export async function readNotificationSettings(
    ownerId: string,
): Promise<NotificationSettings> {
    try {
        const raw = await AsyncStorage.getItem(storageKey(ownerId));
        const stored: unknown = raw === null ? null : JSON.parse(raw);
        return isStoredSettings(stored)
            ? { ...notificationSettingsData, ...stored }
            : notificationSettingsData;
    } catch (error) {
        reportError(error);
        return notificationSettingsData;
    }
}

export async function writeNotificationSettings(
    ownerId: string,
    settings: NotificationSettings,
): Promise<void> {
    await AsyncStorage.setItem(storageKey(ownerId), JSON.stringify(settings));
}

export async function clearNotificationSettings(
    ownerId: string,
): Promise<void> {
    await AsyncStorage.removeItem(storageKey(ownerId));
}
