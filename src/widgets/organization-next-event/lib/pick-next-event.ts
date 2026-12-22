import type { OrganizationEventResponse } from '@/entities/organization';

import { countDaysUntil } from './count-days-until';
import { getEventStart } from './get-event-start';

export type NextEvent = {
    event: OrganizationEventResponse;
    start: Date | null;
    daysAway: number | null;
};

export function pickNextEvent(
    scheduled: OrganizationEventResponse[],
    now: number,
): NextEvent | null {
    const dated = scheduled
        .map(event => ({ event, start: getEventStart(event) }))
        .filter(
            (item): item is { event: OrganizationEventResponse; start: Date } =>
                item.start !== null && countDaysUntil(item.start, now) >= 0,
        )
        .sort((a, b) => a.start.getTime() - b.start.getTime());
    const soonest = dated[0];

    if (soonest) {
        return {
            ...soonest,
            daysAway: countDaysUntil(soonest.start, now),
        };
    }

    const first = scheduled[0];
    return first
        ? { event: first, start: getEventStart(first), daysAway: null }
        : null;
}
