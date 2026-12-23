import { useQueryClient } from '@tanstack/react-query';

import { type EventSummaryResponse, eventQueryKeys, useGetEventsInfinite } from '@/entities/event';

import { useNow } from '@/shared/hooks/use-now';

import { pickUpcomingEvents } from '../../lib/pick-upcoming-events';

const NOW_STEP_MS = 60_000;
const LIST_PARAMS = { status: 'scheduled', dateAsc: true } as const;

type UpcomingEventsState =
    | { status: 'loading' }
    | { status: 'error'; retry: () => void }
    | { status: 'empty' }
    | { status: 'ready'; events: EventSummaryResponse[] };

export function useUpcomingEvents(): UpcomingEventsState {
    const queryClient = useQueryClient();
    const now = useNow(NOW_STEP_MS);
    const list = useGetEventsInfinite(LIST_PARAMS, { initialPageSize: 10 });
    const events = pickUpcomingEvents(list.events, now);

    const retry = () =>
        queryClient.refetchQueries({
            queryKey: eventQueryKeys.infiniteList(LIST_PARAMS),
        });

    if (list.error && list.events.length === 0) {
        return { status: 'error', retry };
    }
    if (list.isLoading) {
        return { status: 'loading' };
    }
    if (events.length === 0) {
        return { status: 'empty' };
    }
    return { status: 'ready', events };
}
