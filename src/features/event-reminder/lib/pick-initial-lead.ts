import type { ReminderLead } from '@/shared/api/mock/event-reminders/event-reminder';

import { DEFAULT_REMINDER_LEAD } from '../config/reminder-defaults';
import type { OfferedReminder } from './get-reminder-options';

export function pickInitialLead(
    options: OfferedReminder[],
    stored: ReminderLead | undefined,
): ReminderLead | null {
    const offered = (lead: ReminderLead | undefined) =>
        options.some(option => option.lead === lead);

    if (stored && offered(stored)) {
        return stored;
    }
    if (offered(DEFAULT_REMINDER_LEAD)) {
        return DEFAULT_REMINDER_LEAD;
    }
    return options[0]?.lead ?? null;
}
