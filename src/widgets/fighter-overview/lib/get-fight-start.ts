import type { ScheduledFighterFightResponse } from '@/entities/fighter';

import { parseDateOnly } from '@/shared/lib/dates/parse-date-only';

export function getFightStart({
    startsAt,
    date,
}: Pick<ScheduledFighterFightResponse, 'startsAt' | 'date'>): Date | null {
    const instant = startsAt ? new Date(startsAt) : null;

    return instant && !Number.isNaN(instant.getTime())
        ? instant
        : parseDateOnly(date);
}
