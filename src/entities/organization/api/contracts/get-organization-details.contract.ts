import type { OrganizationDetailsResponse } from '../../types/organization-details-response.type';

export interface GetOrganizationDetailsRequest {
    organizationSlug: string;
}

export interface GetOrganizationDetailsResponse {
    organizationDetails: OrganizationDetailsResponse;
}
