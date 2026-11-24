import type { EventSummaryResponse } from '@/entities/event';
import type { OrganizationSummaryResponse } from '@/entities/organization';

import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';

import type { FeaturedOrganization } from '../types/featured-organization.type';

const MAX_ORGANIZATIONS = 2;

function toFeatured(org: OrganizationSummaryResponse): FeaturedOrganization {
    return {
        slug: org.slug,
        name: org.fullName,
        initials: initialsFormatter(org.fullName),
        headquarters: org.headquarters,
        logoUri: org.logoURI,
    };
}

export function pickFeaturedOrganizations(
    organizations: OrganizationSummaryResponse[],
    events: EventSummaryResponse[],
): FeaturedOrganization[] {
    const slugsInEvents = [
        ...new Set(events.map(event => event.organizationSlug)),
    ];
    const inEvents = slugsInEvents.flatMap(slug =>
        organizations.filter(org => org.slug === slug),
    );
    const rest = organizations.filter(org => !inEvents.includes(org));

    return [...inEvents, ...rest].slice(0, MAX_ORGANIZATIONS).map(toFeatured);
}
