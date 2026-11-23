import type { DateString, URIString } from '@/shared/types/branded.type';

import type { FighterMediaLinkDetailsResponse } from './fighter-media-link-details-response.type';

export interface FighterProfileResponse {
    id: number;
    slug: string;
    fullName: string;
    nickname: string | null;
    firstName: string | null;
    lastName: string | null;
    middleName: string | null;
    givenName: string | null;
    fightPicURI: URIString | null;
    profilePicURI: URIString | null;
    born: string | null;
    fightsOutOf: string | null;
    countryFlagURI: URIString | null;
    regionId: number | null;
    region: string | null;
    verified: boolean;
    dateOfBirth: DateString | null;
    age: number | null;
    height: string | null;
    reach: string | null;
    mediaLinks: FighterMediaLinkDetailsResponse[];
    country: FighterCountryResponse | null;
}

export interface FighterCountryResponse {
    id: number;
    name: string;
    isoCode: string;
}
