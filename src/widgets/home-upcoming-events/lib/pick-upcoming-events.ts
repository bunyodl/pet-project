import { type EventSummaryResponse, hasLiveWindowPassed } from '@/entities/event';

const MAX_EVENTS = 3;

export function pickUpcomingEvents(
    events: EventSummaryResponse[],
    now: number,
): EventSummaryResponse[] {
    const current = events.filter(event => !hasLiveWindowPassed(event, now));
    const featured = current.find(event => event.featured) ?? current[0];

    return current.filter(event => event !== featured).slice(0, MAX_EVENTS);
}
