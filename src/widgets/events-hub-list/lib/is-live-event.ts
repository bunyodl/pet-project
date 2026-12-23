import type { EventSummaryResponse } from '@/entities/event';

import { LIVE_WINDOW_MS } from '../config/hub-list-config';

export function isLiveEvent(event: EventSummaryResponse, now: number) {
    if (event.status !== 'scheduled' || !event.startsAt) {
        return false;
    }
    if (event.resultsStatus === 'Updated') {
        return false;
    }
    const sinceStart = now - Date.parse(event.startsAt);
    return sinceStart >= 0 && sinceStart < LIVE_WINDOW_MS;
}
