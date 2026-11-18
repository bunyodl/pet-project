import type { URIString } from '@/shared/types/branded.type';

/**
 * Social media or external link associated with a fighter profile.
 */
export interface FighterMediaLinkDetailsResponse {
    /** Platform name (e.g., "Instagram", "Twitter", "YouTube") */
    platform: string;
    /** URL to the fighter's profile or content on the platform */
    linkURI: URIString;
}
