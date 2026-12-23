import type { EventSummaryResponse } from '../types/event-summary-response.type';
import { hasLiveWindowPassed } from './live-window';

export function pickFeaturedEvent(
    events: EventSummaryResponse[],
    now: number,
): EventSummaryResponse | undefined {
    const current = events.filter(event => !hasLiveWindowPassed(event, now));

    return current.find(event => event.featured) ?? current[0];
}
