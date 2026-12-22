import type { OrganizationEventResponse } from '@/entities/organization';

import { parseDateOnly } from '@/shared/lib/dates/parse-date-only';

export function getEventStart({
    startsAt,
    time,
    date,
}: Pick<OrganizationEventResponse, 'startsAt' | 'time' | 'date'>): Date | null {
    const instant = time && startsAt ? new Date(startsAt) : null;

    return instant && !Number.isNaN(instant.getTime())
        ? instant
        : parseDateOnly(date);
}
