import type { ScheduledFighterFightResponse } from '@/entities/fighter';

import { parseDateOnly } from '@/shared/lib/dates/parse-date-only';

const DAY_FORMAT: Intl.DateTimeFormatOptions = {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
};

export function formatNextFightLine({
    eventName,
    date,
}: Pick<ScheduledFighterFightResponse, 'eventName' | 'date'>): string {
    const day = parseDateOnly(date);

    return day
        ? `${eventName} · ${new Intl.DateTimeFormat('en-US', DAY_FORMAT).format(day)}`
        : eventName;
}
