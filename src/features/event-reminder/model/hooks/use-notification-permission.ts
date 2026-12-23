import { useQuery } from '@tanstack/react-query';
import * as Notifications from 'expo-notifications';

import { eventReminderKeys } from '../query-keys';

export function useNotificationPermission(enabled = true) {
    const { data, isPending } = useQuery({
        queryKey: eventReminderKeys.permission(),
        queryFn: async () => (await Notifications.getPermissionsAsync()).granted,
        enabled,
        staleTime: 0,
        gcTime: 0,
        networkMode: 'always',
        meta: { persist: false },
    });

    return { granted: data === true, checking: isPending };
}
