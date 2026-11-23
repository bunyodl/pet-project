import type * as Notifications from 'expo-notifications';

type Status = Notifications.NotificationPermissionsStatus;

const undetermined: Status = {
    status: 'undetermined' as Status['status'],
    granted: false,
    canAskAgain: true,
    expires: 'never',
};
const granted: Status = {
    status: 'granted' as Status['status'],
    granted: true,
    canAskAgain: true,
    expires: 'never',
};
let permissions = undetermined;

export const SchedulableTriggerInputTypes = {
    CALENDAR: 'calendar',
    DAILY: 'daily',
    WEEKLY: 'weekly',
    MONTHLY: 'monthly',
    YEARLY: 'yearly',
    DATE: 'date',
    TIME_INTERVAL: 'timeInterval',
} as const;

export const setNotificationHandler = jest.fn();

export const getPermissionsAsync = jest.fn(async () => permissions);
export const requestPermissionsAsync = jest.fn(async () => {
    permissions = granted;
    return permissions;
});

export const scheduleNotificationAsync = jest.fn(async () => 'notification-id');
export const cancelScheduledNotificationAsync = jest.fn(async () => {});
export const cancelAllScheduledNotificationsAsync = jest.fn(async () => {});
export const getAllScheduledNotificationsAsync = jest.fn(async () => []);

export function __reset(): void {
    permissions = undetermined;
}
