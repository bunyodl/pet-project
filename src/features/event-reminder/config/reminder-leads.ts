import type { ReminderLead } from '@/shared/api/mock/event-reminders/event-reminder';

const MINUTE_MS = 60_000;

export type ReminderLeadOption = {
    lead: ReminderLead;
    title: string;
    shortTitle: string;
    offsetMs: number;
    notificationBody: string;
};

export const REMINDER_LEADS: ReminderLeadOption[] = [
    {
        lead: 'start',
        title: 'When it starts',
        shortTitle: 'At the start',
        offsetMs: 0,
        notificationBody: 'It starts now.',
    },
    {
        lead: '30m',
        title: '30 minutes before',
        shortTitle: '30 minutes before',
        offsetMs: 30 * MINUTE_MS,
        notificationBody: 'It starts in 30 minutes.',
    },
    {
        lead: '1h',
        title: '1 hour before',
        shortTitle: '1 hour before',
        offsetMs: 60 * MINUTE_MS,
        notificationBody: 'It starts in 1 hour.',
    },
];

export function getLeadOption(lead: ReminderLead): ReminderLeadOption {
    return REMINDER_LEADS.find(
        option => option.lead === lead,
    ) as ReminderLeadOption;
}
