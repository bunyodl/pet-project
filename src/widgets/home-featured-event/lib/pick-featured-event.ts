import { type EventSummaryResponse, hasLiveWindowPassed } from '@/entities/event';

export function pickFeaturedEvent(
    events: EventSummaryResponse[],
    now: number,
): EventSummaryResponse | undefined {
    const current = events.filter(event => !hasLiveWindowPassed(event, now));

    return current.find(event => event.featured) ?? current[0];
}
