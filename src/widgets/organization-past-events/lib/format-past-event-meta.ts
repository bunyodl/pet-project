import type { OrganizationEventResponse } from '@/entities/organization';

import { formatDateOnly } from '@/shared/lib/dates/format-date-only';

export function formatPastEventMeta({
    date,
    startsAt,
    location,
}: Pick<OrganizationEventResponse, 'date' | 'startsAt' | 'location'>) {
    const day = formatDateOnly(date ?? startsAt, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });

    return [day, location].filter(Boolean).join(' · ');
}
