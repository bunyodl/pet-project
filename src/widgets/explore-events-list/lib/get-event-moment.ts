import { getEventStart, getEventStartTime } from '@/entities/event';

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
    const date = getEventStart(event);
    return date ? { date, hasTime: getEventStartTime(event) !== null } : null;
}
