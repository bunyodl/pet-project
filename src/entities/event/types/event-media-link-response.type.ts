import type { DateTimeString, URIString } from '@/shared/types/branded.type';

/**
 * Event media link response from the API.
 * Matches EventMediaLinkDTO from the OpenAPI spec.
 */
export interface EventMediaLinkResponse {
    id: number;
    platform: string;
    linkURI: URIString;
    eventId: number;
    createdAt: DateTimeString;
    updatedAt: DateTimeString | null;
}
