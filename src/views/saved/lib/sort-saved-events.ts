import type { SavedEvent } from '@/shared/api/mock/saved/saved-event';
import { parseDateOnly } from '@/shared/lib/dates/parse-date-only';

import { isPastDate } from './get-saved-event-status';

function dayOf(event: SavedEvent): number {
    return parseDateOnly(event.date)?.getTime() ?? Number.POSITIVE_INFINITY;
}

export function sortSavedEvents(events: SavedEvent[], now: Date): SavedEvent[] {
    const upcoming = events.filter(event => !isPastDate(event.date, now));
    const past = events.filter(event => isPastDate(event.date, now));
    return [
        ...upcoming.sort((a, b) => dayOf(a) - dayOf(b)),
        ...past.sort((a, b) => dayOf(b) - dayOf(a)),
    ];
}
