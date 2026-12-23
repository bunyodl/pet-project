import { LIVE_WINDOW_MS } from '../config/live-window';
import type { EventSummaryResponse } from '../types/event-summary-response.type';
import type { EventDateTimeSource } from './get-event-date-parts';
import { getEventStartTime } from './get-event-start';

type LiveSource = Pick<EventSummaryResponse, 'status' | 'resultsStatus' | 'time' | 'startsAt'>;

export function isWithinLiveWindow(startTime: number, now: number) {
    const sinceStart = now - startTime;

    return sinceStart >= 0 && sinceStart < LIVE_WINDOW_MS;
}

export function hasLiveWindowPassed(
    event: Pick<EventDateTimeSource, 'time' | 'startsAt'>,
    now: number,
) {
    const startTime = getEventStartTime(event);

    return startTime !== null && now - startTime >= LIVE_WINDOW_MS;
}

export function isLiveEvent(event: LiveSource, now: number) {
    if (event.status !== 'scheduled' || event.resultsStatus === 'Updated') {
        return false;
    }
    const startTime = getEventStartTime(event);

    return startTime !== null && isWithinLiveWindow(startTime, now);
}
