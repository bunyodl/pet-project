import { parseDateOnly } from '@/shared/utils/date-only/parse-date-only';

interface BuildOrganizationAboutTextParams {
    fullName: string;
    alias: string | null;
    headquarters: string | null;
    foundedOn: string | null;
    ownedBy?: string | null;
    upcomingEventsCount?: number;
    pastEventsCount?: number;
}

function formatOrganizationName(
    fullName: string,
    alias: string | null,
): string {
    return alias && alias !== fullName ? `${fullName} (${alias})` : fullName;
}

/**
 * Descriptive phrases about the organization, e.g. "based in Las Vegas".
 */
function buildOrganizationFacts({
    headquarters,
    foundedOn,
    ownedBy,
}: Pick<
    BuildOrganizationAboutTextParams,
    'headquarters' | 'foundedOn' | 'ownedBy'
>): string[] {
    const facts: string[] = [];

    if (headquarters) {
        facts.push(`based in ${headquarters}`);
    }

    if (foundedOn) {
        const year = parseDateOnly(foundedOn)?.getFullYear();
        if (year) facts.push(`founded in ${String(year)}`);
    }

    if (ownedBy) {
        facts.push(`owned by ${ownedBy}`);
    }

    return facts;
}

/**
 * Builds visible about copy for the organization page body.
 *
 * Returns null when the API exposes no distinguishing facts, so pages are not
 * filled with boilerplate that repeats across every organization.
 */
export function buildOrganizationAboutText({
    fullName,
    alias,
    headquarters,
    foundedOn,
    ownedBy,
    upcomingEventsCount,
    pastEventsCount,
}: BuildOrganizationAboutTextParams): string | null {
    const facts = buildOrganizationFacts({ headquarters, foundedOn, ownedBy });

    const inventoryParts: string[] = [];
    if (typeof upcomingEventsCount === 'number' && upcomingEventsCount > 0) {
        inventoryParts.push(
            `${upcomingEventsCount} upcoming ${upcomingEventsCount === 1 ? 'event' : 'events'}`,
        );
    }
    if (typeof pastEventsCount === 'number' && pastEventsCount > 0) {
        inventoryParts.push(
            `${pastEventsCount} past ${pastEventsCount === 1 ? 'event' : 'events'}`,
        );
    }

    if (facts.length === 0 && inventoryParts.length === 0) {
        return null;
    }

    const displayName = formatOrganizationName(fullName, alias);
    const summary =
        facts.length > 0
            ? `${displayName} is a combat sports organization ${facts.join(', ')}.`
            : `${displayName} is a combat sports organization.`;

    const inventory =
        inventoryParts.length > 0
            ? ` Explore ${inventoryParts.join(' and ')}, fight cards, and results on Greyball.`
            : ' Explore upcoming events, fight cards, and results on Greyball.';

    return `${summary}${inventory}`;
}
