import { useGetEventDetails } from '@/entities/event';
import { useGetUserPicks } from '@/entities/prediction';

import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

import { RECAP_PICKS_QUERY } from '../../config/recap-config';
import {
    computeRecapTotals,
    countedPicks,
} from '../../lib/compute-recap-totals';

export type RecapStatus =
    | 'loading'
    | 'error'
    | 'offline'
    | 'not-finished'
    | 'empty'
    | 'ready';

export function useRecap(eventSlug: string) {
    const user = useGetCurrentUser();
    const picks = useGetUserPicks(RECAP_PICKS_QUERY);
    const details = useGetEventDetails(eventSlug);
    const event = picks.data?.events.find(item => item.slug === eventSlug);
    const fights = countedPicks(event?.fights ?? []);
    const detailsPending =
        details.data === undefined &&
        !details.isError &&
        details.fetchStatus !== 'paused';
    const guest = user.data === null;

    function status(): RecapStatus {
        if (details.data && details.data.event.status !== 'finished') {
            return 'not-finished';
        }
        if (guest) return 'empty';
        if (picks.data === undefined) {
            if (picks.isError) return 'error';
            return picks.fetchStatus === 'paused' ? 'offline' : 'loading';
        }
        if (detailsPending) return 'loading';
        return fights.length === 0 ? 'empty' : 'ready';
    }

    return {
        status: status(),
        eventName: details.data?.event.name ?? event?.name ?? '',
        fights,
        totals: computeRecapTotals(fights),
        retry: () => {
            void picks.refetch();
            void details.refetch();
        },
    };
}
