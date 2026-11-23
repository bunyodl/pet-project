export type ReminderLead = 'start' | '30m' | '1h';

export interface EventReminder {
    eventSlug: string;
    eventName: string;
    startsAt: string;
    lead: ReminderLead;
    sendResults: boolean;
    notificationId: string | null;
}
