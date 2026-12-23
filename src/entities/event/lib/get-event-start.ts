import { parseDateOnly } from '@/shared/lib/dates/parse-date-only';

import type { EventDateTimeSource } from './get-event-date-parts';

export function getEventStartTime({
    time,
    startsAt,
}: Pick<EventDateTimeSource, 'time' | 'startsAt'>): number | null {
    if (!time || !startsAt) {
        return null;
    }
    const instant = Date.parse(startsAt);

    return Number.isNaN(instant) ? null : instant;
}

export function getEventStart(event: EventDateTimeSource): Date | null {
    const startTime = getEventStartTime(event);

    return startTime === null ? parseDateOnly(event.date) : new Date(startTime);
}
