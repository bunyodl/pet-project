import * as Notifications from 'expo-notifications';
import type { Href } from 'expo-router';

import { reportError } from '@/shared/lib/error-reporter';

interface LocalNotification {
    title: string;
    body: string;
    fireAt: number;
    url: Href;
}

export async function scheduleLocalNotification({
    title,
    body,
    fireAt,
    url,
}: LocalNotification): Promise<string> {
    return Notifications.scheduleNotificationAsync({
        content: { title, body, data: { url } },
        trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DATE,
            date: new Date(fireAt),
        },
    });
}

export async function tryScheduleLocalNotification(
    notification: LocalNotification,
): Promise<string | null> {
    try {
        if (notification.fireAt <= Date.now()) {
            throw new Error('Reminder time passed');
        }
        return await scheduleLocalNotification(notification);
    } catch (error) {
        reportError(error);
        return null;
    }
}

export async function cancelLocalNotification(id: string | null): Promise<void> {
    if (id === null) {
        return;
    }
    try {
        await Notifications.cancelScheduledNotificationAsync(id);
    } catch (error) {
        reportError(error);
    }
}
