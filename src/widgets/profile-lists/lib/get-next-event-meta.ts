import type { OrganizationEventResponse } from '@/entities/organization';

import { parseDateOnly } from '@/shared/lib/dates/parse-date-only';

import { countDaysUntil } from './count-days-until';

function toStart({
    startsAt,
    time,
    date,
}: Pick<OrganizationEventResponse, 'startsAt' | 'time' | 'date'>): Date | null {
    const instant = time && startsAt ? new Date(startsAt) : null;
    return instant && !Number.isNaN(instant.getTime()) ? instant : parseDateOnly(date);
}

function formatDaysAway(days: number): string {
    if (days === 0) {
        return 'Next event today';
    }
    if (days === 1) {
        return 'Next event tomorrow';
    }
    return `Next event in ${String(days)} days`;
}

export function getNextEventMeta(
    scheduled: OrganizationEventResponse[],
    now: number,
): string | null {
    const days = scheduled
        .map(toStart)
        .filter(start => start !== null)
        .map(start => countDaysUntil(start, now))
        .filter(away => away >= 0)
        .sort((a, b) => a - b)[0];

    return days === undefined ? null : formatDaysAway(days);
}
