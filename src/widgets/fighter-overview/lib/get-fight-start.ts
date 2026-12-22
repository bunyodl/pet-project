import { parseDateOnly } from '@/shared/lib/dates/parse-date-only';
import type { ScheduledFighterFightResponse } from '@/shared/types/fight/fighting-record-details-response.type';

export function getFightStart({
    startsAt,
    date,
}: Pick<ScheduledFighterFightResponse, 'startsAt' | 'date'>): Date | null {
    const instant = startsAt ? new Date(startsAt) : null;

    return instant && !Number.isNaN(instant.getTime())
        ? instant
        : parseDateOnly(date);
}
