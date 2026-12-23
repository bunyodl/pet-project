import type { TapeFighter } from '@/widgets/fight-tale-of-the-tape';

import type { FightRecordFighter } from '../types/fight-record.type';
import { formatFighterRecord } from './format-fighter-record';

export function toTapeFighter(fighter: FightRecordFighter, age: string | null): TapeFighter {
    return {
        record: formatFighterRecord(fighter),
        age,
        height: fighter.height,
        reach: fighter.reach,
        stance: fighter.stance,
    };
}
