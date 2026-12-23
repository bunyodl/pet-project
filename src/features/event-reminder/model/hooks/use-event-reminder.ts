import { useQuery, useQueryClient } from '@tanstack/react-query';

import type { ReminderLead } from '@/shared/api/mock/event-reminders/event-reminder';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

import { eventReminderKeys } from '../query-keys';
import { reminderActions } from '../reminder-actions';
import { type EventReminders, readReminders, writeReminders } from '../reminder-storage';

const GUEST_SCOPE = 'guest';
const NO_REMINDERS: EventReminders = {};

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

    const actions = reminderActions({
        target,
        loadCurrent: () =>
            queryClient.ensureQueryData({ queryKey, queryFn: () => readReminders(scope) }),
        save: async next => {
            queryClient.setQueryData(queryKey, next);
            await writeReminders(scope, next);
        },
    });

    return { reminder, ...actions };
}
