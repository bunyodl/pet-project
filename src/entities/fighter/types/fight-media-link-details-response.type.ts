import type { URIString } from '@/shared/types/branded.type';

/**
 * Media link associated with a fight (e.g., video highlights, interviews).
 */
export interface FightMediaLinkDetailsResponse {
    /** URL to the media content */
    linkURI: URIString;
    /** Platform name (e.g., "YouTube", "Twitter") */
    platform: string;
}
