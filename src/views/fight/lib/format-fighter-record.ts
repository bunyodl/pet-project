import type { FightRecordFighter } from '../types/fight-record.type';

export function formatFighterRecord(fighter: FightRecordFighter): string | null {
    if (fighter.record) {
        return fighter.record;
    }

    const { wins, losses, draws } = fighter.stats;

    return `${wins}-${losses}-${draws}`;
}
