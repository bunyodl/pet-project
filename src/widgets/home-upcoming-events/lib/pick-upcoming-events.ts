import type { EventSummaryResponse } from '@/entities/event';

const MAX_EVENTS = 3;

export function pickUpcomingEvents(
    events: EventSummaryResponse[],
): EventSummaryResponse[] {
    const featured = events.find(event => event.featured) ?? events[0];
    return events.filter(event => event !== featured).slice(0, MAX_EVENTS);
}
