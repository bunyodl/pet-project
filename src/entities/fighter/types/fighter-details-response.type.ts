import type { FighterProfileResponse } from './fighter-profile-response.type';
import type { FightingRecordDetailsResponse } from './fighting-record-details-response.type';

/**
 * Complete fighter details response from the API.
 * Contains the fighter's profile information and all their fighting records across disciplines.
 */
export interface FighterDetailsResponse {
    /** Fighter's profile information including personal details and media links */
    fighterProfile: FighterProfileResponse;
    /** List of fighting records across different disciplines (e.g., MMA, Grappling) */
    fightingRecords: FightingRecordDetailsResponse[];
}
