import { useQueries, useQueryClient } from '@tanstack/react-query';

import {
    eventQueryKeys,
    fetchEventDetails,
    isWithinFightweek,
    useGetEventsInfinite,
} from '@/entities/event';

import { unwrap } from '@/shared/api/unwrap';

import { toWeekFighters } from '../../lib/to-week-fighters';
import type { WeekFighter } from '../../types/week-fighter.type';

const LIST_PARAMS = { status: 'scheduled', dateAsc: true } as const;
const MAX_EVENTS = 3;
const DETAILS_STALE_MS = 1000 * 60 * 5;

type FightingThisWeekState =
    | { status: 'loading' }
    | { status: 'error'; retry: () => void }
    | { status: 'empty' }
    | { status: 'ready'; fighters: WeekFighter[] };

export function useFightingThisWeek(): FightingThisWeekState {
    const queryClient = useQueryClient();
    const list = useGetEventsInfinite(LIST_PARAMS, { initialPageSize: 10 });
    const weekEvents = list.events
        .filter(event => isWithinFightweek(event.date))
        .slice(0, MAX_EVENTS);
    const details = useQueries({
        queries: weekEvents.map(event => ({
            queryKey: eventQueryKeys.detailsBySlug(event.slug),
            queryFn: async () =>
                unwrap(
                    await fetchEventDetails(event.slug),
                    "We couldn't load this event. Try again.",
                ),
            staleTime: DETAILS_STALE_MS,
        })),
    });

    const retry = () => {
        void queryClient.refetchQueries({
            queryKey: eventQueryKeys.infiniteList(LIST_PARAMS),
        });
        for (const query of details) {
            void query.refetch();
        }
    };

    const loaded = details.flatMap(query => (query.data ? [query.data] : []));
    const allFailed = details.length > 0 && loaded.length === 0 && details.every(q => q.error);

    if ((list.error && list.events.length === 0) || allFailed) {
        return { status: 'error', retry };
    }
    if (list.isLoading || details.some(query => query.isLoading)) {
        return { status: 'loading' };
    }
    const fighters = loaded.flatMap(({ event }) => toWeekFighters(event));
    if (fighters.length === 0) {
        return { status: 'empty' };
    }
    return { status: 'ready', fighters };
}
