import type { EventReminder, ReminderLead } from '@/shared/api/mock/event-reminders/event-reminder';
import { track } from '@/shared/lib/analytics/analytics';
import { showToast } from '@/shared/ui/show-toast';

import { getLeadOption } from '../config/reminder-leads';
import { cancelLocalNotification, tryScheduleLocalNotification } from './local-notification';
import type { EventReminders } from './reminder-storage';

const MINUTE_MS = 60_000;

interface ReminderPick {
    lead: ReminderLead;
    sendResults: boolean;
}

interface ReminderActionsParams {
    target: { slug: string; name: string; startsAt: number };
    loadCurrent: () => Promise<EventReminders>;
    save: (next: EventReminders) => Promise<void>;
}

export function reminderActions({ target, loadCurrent, save }: ReminderActionsParams) {
    async function setReminder({ lead, sendResults }: ReminderPick) {
        const current = await loadCurrent();
        const option = getLeadOption(lead);
        const notificationId = await tryScheduleLocalNotification({
            title: target.name,
            body: option.notificationBody,
            fireAt: target.startsAt - option.offsetMs,
        });
        if (notificationId === null) {
            showToast({ message: "Couldn't set the reminder. Try again.", tone: 'loss' });
            return;
        }
        await cancelLocalNotification(current[target.slug]?.notificationId ?? null);
        const created: EventReminder = {
            eventSlug: target.slug,
            lead,
            sendResults,
            notificationId,
        };
        await save({ ...current, [target.slug]: created });
        track('reminder_set', { lead_minutes: option.offsetMs / MINUTE_MS });
        showToast({ message: `Reminder set · ${option.title.toLowerCase()}` });
    }

    async function removeReminder() {
        const current = await loadCurrent();
        await cancelLocalNotification(current[target.slug]?.notificationId ?? null);
        const { [target.slug]: _removed, ...rest } = current;
        await save(rest);
        showToast({ message: 'Reminder turned off' });
    }

    return { setReminder, removeReminder };
}
