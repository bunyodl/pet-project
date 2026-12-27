import type { EventReminder, ReminderLead } from '@/shared/api/mock/event-reminders/event-reminder';
import { entityHref } from '@/shared/config/entity-href';
import { routes } from '@/shared/config/routes';
import { track } from '@/shared/lib/analytics/analytics';
import { reportError } from '@/shared/lib/error-reporter';
import { showToast } from '@/shared/ui/show-toast';

import { getLeadOption } from '../config/reminder-leads';
import { cancelLocalNotification, tryScheduleLocalNotification } from './local-notification';
import type { EventReminders } from './reminder-storage';

const MINUTE_MS = 60_000;
const SET_FAILED = "Couldn't set the reminder. Try again.";
const REMOVE_FAILED = "Couldn't turn off the reminder. Try again.";

interface ReminderPick {
    lead: ReminderLead;
    sendResults: boolean;
}

interface ReminderActionsParams {
    target: { slug: string; name: string; startsAt: number };
    loadCurrent: () => Promise<EventReminders>;
    save: (next: EventReminders) => Promise<void>;
}

async function withFailureToast(action: () => Promise<void>, message: string): Promise<void> {
    try {
        await action();
    } catch (error) {
        reportError(error);
        showToast({ message, tone: 'loss' });
    }
}

export function reminderActions({ target, loadCurrent, save }: ReminderActionsParams) {
    async function applyReminder({ lead, sendResults }: ReminderPick) {
        const current = await loadCurrent();
        const option = getLeadOption(lead);
        const notificationId = await tryScheduleLocalNotification({
            title: target.name,
            body: option.notificationBody,
            fireAt: target.startsAt - option.offsetMs,
            url: entityHref.event(target.slug) ?? routes.eventsHub,
        });
        if (notificationId === null) {
            showToast({ message: SET_FAILED, tone: 'loss' });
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

    async function clearReminder() {
        const current = await loadCurrent();
        await cancelLocalNotification(current[target.slug]?.notificationId ?? null);
        const { [target.slug]: _removed, ...rest } = current;
        await save(rest);
        showToast({ message: 'Reminder turned off' });
    }

    return {
        setReminder: (pick: ReminderPick) =>
            withFailureToast(() => applyReminder(pick), SET_FAILED),
        removeReminder: () => withFailureToast(clearReminder, REMOVE_FAILED),
    };
}
