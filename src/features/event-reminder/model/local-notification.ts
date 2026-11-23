import * as Notifications from 'expo-notifications';

import { reportError } from '@/shared/lib/error-reporter';

type LocalNotification = {
    title: string;
    body: string;
    fireAt: number;
};

export async function scheduleLocalNotification({
    title,
    body,
    fireAt,
}: LocalNotification): Promise<string | null> {
    try {
        return await Notifications.scheduleNotificationAsync({
            content: { title, body },
            trigger: {
                type: Notifications.SchedulableTriggerInputTypes.DATE,
                date: new Date(fireAt),
            },
        });
    } catch (error) {
        reportError(error);
        return null;
    }
}

export async function cancelLocalNotification(
    id: string | null,
): Promise<void> {
    if (id === null) return;
    try {
        await Notifications.cancelScheduledNotificationAsync(id);
    } catch (error) {
        reportError(error);
    }
}
