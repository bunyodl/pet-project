import { useQuery, useQueryClient } from '@tanstack/react-query';

import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

import { eventReminderKeys } from '../query-keys';
import { type EventReminders, readReminders, writeReminders } from '../reminder-storage';

const GUEST_SCOPE = 'guest';
const NO_REMINDERS: EventReminders = {};

export function useReminderStore() {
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

    return {
        reminders: data ?? NO_REMINDERS,
        loadCurrent: () =>
            queryClient.ensureQueryData({ queryKey, queryFn: () => readReminders(scope) }),
        save: async (next: EventReminders) => {
            queryClient.setQueryData(queryKey, next);
            await writeReminders(scope, next);
        },
    };
}
