import type { RoundFighter } from '@/features/score-round';

import type { FightRecordFighter } from '../types/fight-record.type';
import { getLastName } from './get-last-name';

export function toRoundFighter(fighter: FightRecordFighter): RoundFighter {
    return {
        name: getLastName(fighter.fullName ?? 'TBA'),
        fullName: fighter.fullName ?? 'TBA',
        imageUri: fighter.profilePicURI,
    };
}
