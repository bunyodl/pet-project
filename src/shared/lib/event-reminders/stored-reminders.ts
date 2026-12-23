import * as Notifications from 'expo-notifications';

import type { EventReminder } from '@/shared/api/mock/event-reminders/event-reminder';
import { reportError } from '@/shared/lib/error-reporter';
import { queryCacheStorage } from '@/shared/lib/offline/storage';

export type EventReminders = Record<string, EventReminder>;

export function reminderStorageKey(scope: string): string {
    return `greyball.event-reminders.${scope}`;
}

export async function readStoredReminders(scope: string): Promise<EventReminders> {
    const raw = await queryCacheStorage.getItem(reminderStorageKey(scope));
    return raw === null ? {} : (JSON.parse(raw) as EventReminders);
}

export async function cancelStoredReminders(scope: string): Promise<void> {
    const reminders = await readStoredReminders(scope);
    await Promise.all(
        Object.values(reminders).map(({ notificationId }) =>
            Notifications.cancelScheduledNotificationAsync(notificationId).catch(reportError),
        ),
    );
    await queryCacheStorage.removeItem(reminderStorageKey(scope));
}
