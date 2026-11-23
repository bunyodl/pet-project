import { useNow } from '@/shared/hooks/use-now';

import { CLOCK_STEP_MS } from '../../config/hub-list-config';
import { isLiveEvent } from '../../lib/is-live-event';
import { sortEvents } from '../../lib/sort-events';
import type { HubFilters } from '../../types/hub-list.type';
import { useHubEvents } from './use-hub-events';

export function useScheduledEvents(filters: HubFilters) {
    const now = useNow(CLOCK_STEP_MS);
    const scheduled = useHubEvents('scheduled', filters);
    const liveEvents = scheduled.events.filter(event =>
        isLiveEvent(event, now),
    );
    const upcomingEvents = sortEvents(
        scheduled.events.filter(event => !isLiveEvent(event, now)),
        filters.sort,
    );

    return { ...scheduled, now, liveEvents, upcomingEvents };
}
