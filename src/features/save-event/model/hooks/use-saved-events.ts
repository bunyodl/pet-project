import { useQuery } from '@tanstack/react-query';

import type { SavedEvent } from '@/shared/api/mock/saved/saved-event';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

import { savedEventsKeys } from '../query-keys';
import { readSavedEvents } from '../saved-events-storage';

const GUEST_SCOPE = 'guest';
const NO_EVENTS: SavedEvent[] = [];

export function useSavedEventsScope(): string {
    const { data: user } = useGetCurrentUser();
    return user?.id ?? GUEST_SCOPE;
}

export function useSavedEvents() {
    const scope = useSavedEventsScope();
    const { data } = useQuery({
        queryKey: savedEventsKeys.scope(scope),
        queryFn: () => readSavedEvents(scope),
        placeholderData: NO_EVENTS,
        staleTime: Number.POSITIVE_INFINITY,
        networkMode: 'always',
        meta: { persist: false },
    });

    return { events: data ?? NO_EVENTS };
}
