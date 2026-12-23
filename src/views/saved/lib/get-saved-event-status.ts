import type { ReminderLead } from '@/shared/api/mock/event-reminders/event-reminder';
import { parseDateOnly } from '@/shared/lib/dates/parse-date-only';

import { REMINDER_STATUS } from '../config/saved-config';

export interface SavedEventStatus {
    label: string;
    tone: 'reminder' | 'none' | 'results';
}

export function isPastDate(date: string | null, now: Date): boolean {
    const day = parseDateOnly(date);
    if (!day) {
        return false;
    }
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return day.getTime() < today.getTime();
}

export function getSavedEventStatus(
    date: string | null,
    lead: ReminderLead | null,
    now: Date,
): SavedEventStatus {
    if (isPastDate(date, now)) {
        return { label: 'Results available', tone: 'results' };
    }
    if (lead) {
        return { label: REMINDER_STATUS[lead], tone: 'reminder' };
    }
    return { label: 'No reminder', tone: 'none' };
}
