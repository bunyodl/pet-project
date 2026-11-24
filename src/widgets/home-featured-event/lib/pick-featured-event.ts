import type { EventSummaryResponse } from '@/entities/event';

export function pickFeaturedEvent(
    events: EventSummaryResponse[],
): EventSummaryResponse | undefined {
    return events.find(event => event.featured) ?? events[0];
}
