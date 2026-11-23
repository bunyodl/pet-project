import { type EventSummaryResponse, getEventCategory } from '@/entities/event';

import { DISCIPLINE_PATTERNS } from '../config/explore-events-config';

export type EventDiscipline = (typeof DISCIPLINE_PATTERNS)[number][0];

export function getEventDiscipline(
    event: EventSummaryResponse,
): EventDiscipline | null {
    const text = [
        getEventCategory(event.name),
        event.title,
        event.organizationName,
    ].join(' ');

    return (
        DISCIPLINE_PATTERNS.find(([, pattern]) => pattern.test(text))?.[0] ??
        null
    );
}
