import type { DateTimeString } from '@/shared/types/branded.type';

import type { OrganizationMediaLinkResponse } from '../../types/organization-media-link-response.type';

/**
 * Request parameters for listing organizations.
 */
export interface GetOrganizationsRequest {
    name?: string | null;
    alias?: string | null;
    limit?: number;
    offset?: number;
}

/**
 * Summary information for an organization in list views.
 * Matches OrganizationListItemDTO from the OpenAPI spec.
 */
export interface OrganizationSummaryResponse {
    id: number;
    slug: string;
    alias: string;
    fullName: string;
    logoURI: string | null;
    foundedOn: string | null;
    ownedBy: string | null;
    headquarters: string | null;
    mediaLinks: OrganizationMediaLinkResponse[] | null;
    updatedAt: DateTimeString | null;
    /** Start of the latest non-cancelled event that has already started. */
    lastEventAt: DateTimeString | null;
}

/**
 * Response from the organizations list API.
 * Matches ListOrganizationsResponseDTO from the OpenAPI spec.
 */
export interface GetOrganizationsResponse {
    organizations: OrganizationSummaryResponse[];
    organizationsCount: number;
}
