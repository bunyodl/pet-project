import { useQuery, useQueryClient } from '@tanstack/react-query';

import type {
    EventReminder,
    ReminderLead,
} from '@/shared/api/mock/event-reminders/event-reminder';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import { track } from '@/shared/lib/analytics/analytics';
import { reportError } from '@/shared/lib/error-reporter';
import { showToast } from '@/shared/ui/show-toast';

import { getLeadOption } from '../../config/reminder-leads';
import {
    cancelLocalNotification,
    scheduleLocalNotification,
} from '../local-notification';
import { eventReminderKeys } from '../query-keys';
import {
    type EventReminders,
    readReminders,
    writeReminders,
} from '../reminder-storage';

const GUEST_SCOPE = 'guest';
const MINUTE_MS = 60_000;
const NO_REMINDERS: EventReminders = {};

export type ReminderTarget = {
    slug: string;
    name: string;
    startsAt: number;
};

export type ReminderChoice = { lead: ReminderLead; sendResults: boolean };

export function useEventReminder(target: ReminderTarget) {
    const queryClient = useQueryClient();
    const { data: user } = useGetCurrentUser();
    const scope = user?.id ?? GUEST_SCOPE;
    const queryKey = eventReminderKeys.scope(scope);
    const { data } = useQuery({
        queryKey,
        queryFn: () => readReminders(scope),
        placeholderData: NO_REMINDERS,
        staleTime: Number.POSITIVE_INFINITY,
        networkMode: 'always',
        meta: { persist: false },
    });
    const reminder = (data ?? NO_REMINDERS)[target.slug] ?? null;

    async function save(next: EventReminders) {
        queryClient.setQueryData(queryKey, next);
        await writeReminders(scope, next);
    }

    async function setReminder({ lead, sendResults }: ReminderChoice) {
        const current = await queryClient.ensureQueryData({
            queryKey,
            queryFn: () => readReminders(scope),
        });
        const option = getLeadOption(lead);
        const fireAt = target.startsAt - option.offsetMs;
        let notificationId: string;
        try {
            if (fireAt <= Date.now()) throw new Error('Reminder time passed');
            notificationId = await scheduleLocalNotification({
                title: target.name,
                body: option.notificationBody,
                fireAt,
            });
        } catch (error) {
            reportError(error);
            showToast({ message: "Couldn't set the reminder", tone: 'loss' });
            return;
        }
        await cancelLocalNotification(
            current[target.slug]?.notificationId ?? null,
        );
        const created: EventReminder = {
            eventSlug: target.slug,
            lead,
            sendResults,
            notificationId,
        };
        await save({ ...current, [target.slug]: created });
        track('reminder_set', { lead_minutes: option.offsetMs / MINUTE_MS });
        showToast({
            message: `Reminder set · ${option.title.toLowerCase()}`,
        });
    }

    async function removeReminder() {
        const current = await queryClient.ensureQueryData({
            queryKey,
            queryFn: () => readReminders(scope),
        });
        await cancelLocalNotification(
            current[target.slug]?.notificationId ?? null,
        );
        const { [target.slug]: _removed, ...rest } = current;
        await save(rest);
        showToast({ message: 'Reminder turned off' });
    }

    return { reminder, setReminder, removeReminder };
}
