import type { EventReminder, ReminderLead } from '@/shared/api/mock/event-reminders/event-reminder';
import { track } from '@/shared/lib/analytics/analytics';
import { showToast } from '@/shared/ui/show-toast';

import { getLeadOption } from '../../config/reminder-leads';
import { cancelLocalNotification, tryScheduleLocalNotification } from '../local-notification';
import { useReminderStore } from './use-reminder-store';

const MINUTE_MS = 60_000;

export interface ReminderTarget {
    slug: string;
    name: string;
    startsAt: number;
}

export interface ReminderChoice {
    lead: ReminderLead;
    sendResults: boolean;
}

export function useEventReminder(target: ReminderTarget) {
    const { reminders, loadCurrent, save } = useReminderStore();
    const reminder = reminders[target.slug] ?? null;

    async function setReminder({ lead, sendResults }: ReminderChoice) {
        const current = await loadCurrent();
        const option = getLeadOption(lead);
        const notificationId = await tryScheduleLocalNotification({
            title: target.name,
            body: option.notificationBody,
            fireAt: target.startsAt - option.offsetMs,
        });
        if (notificationId === null) {
            showToast({ message: "Couldn't set the reminder", tone: 'loss' });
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

    return { reminder, setReminder, removeReminder };
}
