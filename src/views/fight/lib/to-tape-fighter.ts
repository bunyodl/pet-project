import type { TapeFighter } from '@/widgets/fight-tale-of-the-tape';

import type { FightRecordFighter } from '../types/fight-record.type';
import { formatFighterRecord } from './format-fighter-record';

export function toTapeFighter(fighter: FightRecordFighter): TapeFighter {
    return {
        record: formatFighterRecord(fighter),
        height: fighter.height,
        reach: fighter.reach,
        stance: fighter.stance,
    };
}
