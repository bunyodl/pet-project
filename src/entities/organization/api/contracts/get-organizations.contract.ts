import type { DateTimeString } from '@/shared/types/branded.type';

import type { OrganizationMediaLinkResponse } from '../../types/organization-media-link-response.type';

export interface GetOrganizationsRequest {
    name?: string | null;
    alias?: string | null;
    limit?: number;
    offset?: number;
}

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
    lastEventAt: DateTimeString | null;
}

export interface GetOrganizationsResponse {
    organizations: OrganizationSummaryResponse[];
    organizationsCount: number;
}
