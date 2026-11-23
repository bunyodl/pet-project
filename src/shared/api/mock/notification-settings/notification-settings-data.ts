import type { NotificationSettings } from '@/shared/api/mock/notification-settings/notification-settings';

export const notificationSettingsData: NotificationSettings = {
    push: true,
    eventReminders: true,
    mainCardStarting: true,
    fightResults: true,
    newBouts: true,
    cardChanges: true,
    weeklyDigestEmail: false,
    defaultReminderLeadMinutes: 60,
};
