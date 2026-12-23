import { useState } from 'react';

import { useGetEventDetails } from '@/entities/event';
import { useGetUserPicks } from '@/entities/prediction';

import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

import { RECAP_PICKS_PAGE } from '../../config/recap-config';
import { computeRecapTotals, countedPicks } from '../../lib/compute-recap-totals';
import { recapStatus } from '../../lib/recap-status';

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

    return {
        status: recapStatus({
            signedOut: user.data === null,
            eventStatus: details.data?.event.status,
            picksWaiting: picks.data === undefined || (!event && morePages),
            picksError: picks.isError,
            picksPaused: picks.fetchStatus === 'paused',
            detailsPending,
            fightCount: fights.length,
        }),
        eventName: details.data?.event.name ?? event?.name ?? '',
        fights,
        totals: computeRecapTotals(fights),
        retry: () => {
            void picks.refetch();
            void details.refetch();
        },
    };
}
