import { getDateOnlyParts } from '@/shared/lib/dates/get-date-only-parts';

export type OrganizationStat = { label: string; value: string };

export function getStats(
    eventsCount: number | undefined,
    foundedOn: string | null,
): OrganizationStat[] {
    const foundedYear = getDateOnlyParts(foundedOn)?.year;
    const stats: (OrganizationStat | null)[] = [
        eventsCount === undefined
            ? null
            : { label: 'Events', value: String(eventsCount) },
        foundedYear === undefined
            ? null
            : { label: 'Founded', value: String(foundedYear) },
    ];

    return stats.filter((stat): stat is OrganizationStat => stat !== null);
}
