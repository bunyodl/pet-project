import type { DateString, URIString } from '@/shared/types/branded.type';

import type { FighterMediaLinkDetailsResponse } from './fighter-media-link-details-response.type';

/**
 * Fighter profile information from the API.
 * Contains personal details, physical attributes, and social media links.
 * Matches FighterProfileDTO from the OpenAPI spec.
 */
export interface FighterProfileResponse {
    /** Unique fighter identifier */
    id: number;
    /** URL-friendly unique identifier */
    slug: string;
    /** Fighter's full display name */
    fullName: string;
    /** Fighter's ring name or alias */
    nickname: string | null;
    /** Fighter's first name */
    firstName: string | null;
    /** Fighter's last name */
    lastName: string | null;
    /** Fighter's middle name */
    middleName: string | null;
    /** Fighter's given name (if different from first name) */
    givenName: string | null;
    /** URL to fighter's fight picture */
    fightPicURI: URIString | null;
    /** URL to fighter's profile picture */
    profilePicURI: URIString | null;
    /** Fighter's birthplace (city, country) */
    born: string | null;
    /** Location where fighter trains/fights out of */
    fightsOutOf: string | null;
    /** URL to fighter's country flag image */
    countryFlagURI: URIString | null;
    /** Region identifier for filtering */
    regionId: number | null;
    /** Region name (e.g., "North America", "Europe") */
    region: string | null;
    /** Whether the fighter profile is verified */
    verified: boolean;
    /** Fighter's date of birth in ISO format */
    dateOfBirth: DateString | null;
    /** Fighter's age in years */
    age: number | null;
    /** Fighter's height (e.g., "5'10\" (178cm)") */
    height: string | null;
    /** Fighter's reach (e.g., "73.0\" (185cm)") */
    reach: string | null;
    /** Fighter's social media and external links */
    mediaLinks: FighterMediaLinkDetailsResponse[];
    country: FighterCountryResponse | null;
}

export interface FighterCountryResponse {
    id: number;
    name: string;
    /** ISO 3166-1 alpha-2 ("TJ"), or ISO 3166-2 for UK nations ("GB-ENG") */
    isoCode: string;
}
