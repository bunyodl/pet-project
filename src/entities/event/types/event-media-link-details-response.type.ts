import type { URIString } from '@/shared/types/branded.type';

/**
 * Event-level media link as returned in event details API.
 * Matches EventMediaLinkDetailsDTO from the OpenAPI spec.
 */
export interface EventMediaLinkDetailsResponse {
    platform: string;
    linkURI: URIString;
}
