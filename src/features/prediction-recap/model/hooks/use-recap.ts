import { useState } from 'react';

import { useGetEventDetails } from '@/entities/event';
import { useGetUserPicks } from '@/entities/prediction';

import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

import { RECAP_PICKS_PAGE } from '../../config/recap-config';
import { computeRecapTotals, countedPicks } from '../../lib/compute-recap-totals';

type RecapStatus = 'loading' | 'error' | 'offline' | 'leave' | 'empty' | 'ready';

export function useRecap(eventSlug: string, { enabled = true } = {}) {
    const user = useGetCurrentUser();
    const [offset, setOffset] = useState(0);
    const picks = useGetUserPicks({ ...RECAP_PICKS_PAGE, offset }, { enabled });
    const details = useGetEventDetails(eventSlug, enabled);
    const event = picks.data?.events.find(item => item.slug === eventSlug);
    const nextOffset = offset + RECAP_PICKS_PAGE.limit;
    const morePages = picks.data !== undefined && nextOffset < picks.data.eventsCount;

    if (picks.data && !event && morePages) {
        setOffset(nextOffset);
    }

    const fights = countedPicks(event?.fights ?? []);
    const detailsPending =
        details.data === undefined && !details.isError && details.fetchStatus !== 'paused';

    function status(): RecapStatus {
        const finished = details.data?.event.status;
        if (user.data === null || (finished && finished !== 'finished')) {
            return 'leave';
        }
        if (picks.data === undefined || (!event && morePages)) {
            if (picks.isError) {
                return 'error';
            }
            return picks.fetchStatus === 'paused' ? 'offline' : 'loading';
        }
        if (detailsPending) {
            return 'loading';
        }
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
