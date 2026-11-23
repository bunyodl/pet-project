import type { EventReminder } from '@/shared/api/mock/event-reminders/event-reminder';
import { queryCacheStorage } from '@/shared/lib/offline/storage';

export type EventReminders = Record<string, EventReminder>;

function storageKey(scope: string): string {
    return `greyball.event-reminders.${scope}`;
}

export async function readReminders(scope: string): Promise<EventReminders> {
    const raw = await queryCacheStorage.getItem(storageKey(scope));
    return raw === null ? {} : (JSON.parse(raw) as EventReminders);
}

export function writeReminders(
    scope: string,
    reminders: EventReminders,
): Promise<void> {
    return queryCacheStorage.setItem(
        storageKey(scope),
        JSON.stringify(reminders),
    );
}
