import type { OrganizationEventResponse } from '@/entities/organization';

import { parseDateOnly } from '@/shared/lib/dates/parse-date-only';

export function getEventStart({
    startsAt,
    date,
}: Pick<OrganizationEventResponse, 'startsAt' | 'date'>): Date | null {
    const instant = startsAt ? new Date(startsAt) : null;

    return instant && !Number.isNaN(instant.getTime())
        ? instant
        : parseDateOnly(date);
}
