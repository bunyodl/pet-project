import type { DateTimeString, URIString } from '@/shared/types/branded.type';

/**
 * Organization media link response from the API.
 * Matches OrganizationMediaLinkDTO from the OpenAPI spec.
 */
export interface OrganizationMediaLinkResponse {
    id: number;
    platform: string;
    linkURI: URIString;
    organizationId: number;
    createdAt: DateTimeString;
    updatedAt: DateTimeString | null;
}
