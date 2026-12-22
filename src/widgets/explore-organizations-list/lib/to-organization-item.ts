import type { OrganizationSummaryResponse } from '@/entities/organization';

import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';

import type { ExploreOrganizationItem } from '../types/explore-organizations.type';

export function toOrganizationItem(
    organization: OrganizationSummaryResponse,
): ExploreOrganizationItem {
    return {
        slug: organization.slug,
        name: organization.fullName,
        initials: initialsFormatter(organization.fullName),
        meta: organization.headquarters ?? '',
        logoUri: organization.logoURI,
    };
}
