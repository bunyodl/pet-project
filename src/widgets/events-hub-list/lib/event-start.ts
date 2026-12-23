import type { EventSummaryResponse } from '@/entities/event';

const DATE_ONLY = /^(\d{4})-(\d{2})-(\d{2})/;

export function getEventStart(event: EventSummaryResponse): Date | null {
    if (event.time && event.startsAt) {
        const instant = new Date(event.startsAt);
        if (!Number.isNaN(instant.getTime())) {
            return instant;
        }
    }
    const parts = event.date ? DATE_ONLY.exec(event.date) : null;
    if (!parts) {
        return null;
    }
    return new Date(Number(parts[1]), Number(parts[2]) - 1, Number(parts[3]));
}
