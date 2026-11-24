import {
    type EventSummaryResponse,
    formatEventDisplayName,
    getEventDateParts,
} from '@/entities/event';

import { routes } from '@/shared/config/routes';

import { EVENT_STATUS_WORDS } from '../config/event-status-words';
import type { EventSearchResult } from '../types/search-result.type';
import { joinWithDot } from './join-with-dot';

export function toEventResult(event: EventSummaryResponse): EventSearchResult {
    const date = getEventDateParts(event);

    return {
        kind: 'events',
        id: event.id,
        slug: event.slug,
        title: formatEventDisplayName({
            name: event.name.trim(),
            title: event.title,
        }),
        subtitle: joinWithDot([
            EVENT_STATUS_WORDS[event.status],
            event.location,
        ]),
        month: date ? date.month.toUpperCase() : 'TBA',
        day: date ? String(date.day) : '',
        link: routes.event(event.slug),
    };
}
