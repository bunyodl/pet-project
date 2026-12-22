import type { EventSummaryResponse } from '@/entities/event';
import type { OrganizationDetailsResponse } from '@/entities/organization';

import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';

import type { FeaturedOrganization } from '../types/featured-organization.type';

export const MAX_ORGANIZATIONS = 2;

export function pickOrganizationSlugs(events: EventSummaryResponse[]) {
    return [...new Set(events.map(event => event.organizationSlug))].slice(
        0,
        MAX_ORGANIZATIONS,
    );
}

export function toFeatured(
    org: Pick<
        OrganizationDetailsResponse,
        'slug' | 'fullName' | 'headquarters'
    >,
): FeaturedOrganization {
    return {
        slug: org.slug,
        name: org.fullName,
        initials: initialsFormatter(org.fullName),
        headquarters: org.headquarters,
    };
}
