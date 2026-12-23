import {
    type EventReminders,
    readStoredReminders,
    reminderStorageKey,
} from '@/shared/lib/event-reminders/stored-reminders';
import { queryCacheStorage } from '@/shared/lib/offline/storage';

export type { EventReminders };

export const readReminders = readStoredReminders;

export function writeReminders(scope: string, reminders: EventReminders): Promise<void> {
    return queryCacheStorage.setItem(reminderStorageKey(scope), JSON.stringify(reminders));
}
