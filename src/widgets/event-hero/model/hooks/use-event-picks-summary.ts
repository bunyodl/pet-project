import { useGetUserPicks } from '@/entities/prediction';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';

import { summarizeEventPicks } from '../../lib/summarize-event-picks';

const PAST_PICKS_PAGE = { status: 'past', limit: 50, offset: 0 } as const;

export function useEventPicksSummary(eventSlug: string) {
    const { data } = useGetUserPicks(PAST_PICKS_PAGE, {
        enabled: isFeatureEnabled('myPredictions'),
    });
    const picks = data?.events.find(event => event.slug === eventSlug);

    return picks ? summarizeEventPicks(picks) : null;
}
