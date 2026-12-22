import { queryCacheStorage } from '@/shared/lib/offline/storage';

import { cancelLocalNotification } from './local-notification';
import { readReminders, reminderStorageKey } from './reminder-storage';

export async function cancelUserReminders(scope: string): Promise<void> {
    const reminders = await readReminders(scope);
    await Promise.all(
        Object.values(reminders).map(reminder =>
            cancelLocalNotification(reminder.notificationId),
        ),
    );
    await queryCacheStorage.removeItem(reminderStorageKey(scope));
}
