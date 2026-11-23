import {
    REMINDER_LEADS,
    type ReminderLeadOption,
} from '../config/reminder-leads';

export type OfferedReminder = ReminderLeadOption & { fireAt: number };

export function getReminderOptions(
    startsAt: number,
    now: number,
): OfferedReminder[] {
    return REMINDER_LEADS.map(option => ({
        ...option,
        fireAt: startsAt - option.offsetMs,
    })).filter(option => option.fireAt > now);
}
