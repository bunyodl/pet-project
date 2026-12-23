import type { RoundFighter } from '@/features/score-round';

import { getLastName } from '@/shared/lib/strings/get-last-name';

import type { FightRecordFighter } from '../types/fight-record.type';

export function toRoundFighter(fighter: FightRecordFighter): RoundFighter {
    return {
        name: getLastName(fighter.fullName ?? 'TBA'),
        fullName: fighter.fullName ?? 'TBA',
        imageUri: fighter.profilePicURI,
    };
}
