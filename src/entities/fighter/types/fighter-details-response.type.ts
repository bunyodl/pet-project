import type { FightingRecordDetailsResponse } from '@/shared/types/fight/fighting-record-details-response.type';

import type { FighterProfileResponse } from './fighter-profile-response.type';

export interface FighterDetailsResponse {
    fighterProfile: FighterProfileResponse;
    fightingRecords: FightingRecordDetailsResponse[];
}
