import {
    type EventSummaryResponse,
    hasLiveWindowPassed,
    pickFeaturedEvent,
} from '@/entities/event';

const MAX_EVENTS = 3;

export function pickUpcomingEvents(
    events: EventSummaryResponse[],
    now: number,
): EventSummaryResponse[] {
    const current = events.filter(event => !hasLiveWindowPassed(event, now));
    const featured = pickFeaturedEvent(events, now);

    return current.filter(event => event !== featured).slice(0, MAX_EVENTS);
}
