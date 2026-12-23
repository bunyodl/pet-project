import { parseDateOnly } from '@/shared/lib/dates/parse-date-only';

interface EventMomentSource {
    date: string | null;
    time: string | null;
    startsAt: string | null;
}

export interface EventMoment {
    date: Date;
    hasTime: boolean;
}

export function getEventMoment(event: EventMomentSource): EventMoment | null {
    if (event.time && event.startsAt) {
        const instant = new Date(event.startsAt);
        if (!Number.isNaN(instant.getTime())) {
            return { date: instant, hasTime: true };
        }
    }

    const day = parseDateOnly(event.date);
    return day ? { date: day, hasTime: false } : null;
}
