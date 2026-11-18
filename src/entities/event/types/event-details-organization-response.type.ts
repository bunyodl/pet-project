import type { URIString } from '@/shared/types/branded.type';

/**
 * Organization as returned in event details API.
 * Matches EventDetailsOrganizationDTO from the OpenAPI spec.
 */
export interface EventDetailsOrganizationResponse {
    id: number;
    name: string;
    logoUri: URIString | null;
    slug: string;
}
