import type { OrganizationRoster } from '@/shared/api/mock/organization-roster/organization-roster';
import { getDateOnlyParts } from '@/shared/lib/dates/get-date-only-parts';

export type OrganizationStat = { label: string; value: string };

type StatsSource = {
    eventsCount: number | undefined;
    roster: OrganizationRoster | undefined;
    foundedOn: string | null;
};

function stat(label: string, value: number | undefined) {
    return value === undefined ? null : { label, value: String(value) };
}

export function getStats({
    eventsCount,
    roster,
    foundedOn,
}: StatsSource): OrganizationStat[] {
    return [
        stat('Events', eventsCount),
        stat('Fighters', roster?.fightersCount),
        stat('Cities', roster?.citiesCount),
        stat('Founded', getDateOnlyParts(foundedOn)?.year),
    ].filter((item): item is OrganizationStat => item !== null);
}
