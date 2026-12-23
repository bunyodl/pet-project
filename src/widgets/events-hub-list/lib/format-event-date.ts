import type { EventSummaryResponse } from '@/entities/event';

import { TBA_LABEL } from '../config/hub-list-config';
import { getEventStart } from './event-start';

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

export function formatMonthLabel(event: EventSummaryResponse) {
    const start = getEventStart(event);
    return start
        ? start.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
        : TBA_LABEL;
}

export function formatTileParts(event: EventSummaryResponse) {
    const start = getEventStart(event);
    if (!start) {
        return { month: 'TBA', day: '--' };
    }
    return {
        month: start.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
        day: String(start.getDate()).padStart(2, '0'),
    };
}

export function formatShortDate(event: EventSummaryResponse) {
    const start = getEventStart(event);
    return start
        ? start.toLocaleDateString('en-US', {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
          })
        : TBA_LABEL;
}

export function formatDateWithTime(event: EventSummaryResponse) {
    const start = getEventStart(event);
    if (!start || !event.time) {
        return formatShortDate(event);
    }
    const time = start.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
    });
    return `${formatShortDate(event)} · ${time}`;
}

export function formatTimeUntil(event: EventSummaryResponse, now: number) {
    const start = getEventStart(event);
    if (!start) {
        return null;
    }
    const left = start.getTime() - now;
    if (left >= DAY_MS) {
        return `in ${Math.floor(left / DAY_MS)}d`;
    }
    if (left >= HOUR_MS) {
        return `in ${Math.floor(left / HOUR_MS)}h`;
    }
    return left > 0 ? 'Soon' : null;
}
