import type { FighterProfileResponse } from './fighter-profile-response.type';
import type { FightingRecordDetailsResponse } from './fighting-record-details-response.type';

export interface FighterDetailsResponse {
    fighterProfile: FighterProfileResponse;
    fightingRecords: FightingRecordDetailsResponse[];
}
