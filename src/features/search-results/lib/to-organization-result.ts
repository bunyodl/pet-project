import type { OrganizationSummaryResponse } from '@/entities/organization';

import { entityHref } from '@/shared/config/entity-href';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';

import type { OrganizationSearchResult } from '../types/search-result.type';

export function toOrganizationResult(
    organization: OrganizationSummaryResponse,
): OrganizationSearchResult {
    return {
        kind: 'organizations',
        id: organization.id,
        slug: organization.slug,
        title: organization.fullName,
        subtitle: organization.headquarters,
        initials: initialsFormatter(organization.fullName),
        link: entityHref.organization(organization.slug),
    };
}
