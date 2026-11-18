import type { FighterPickStats } from '../model/types/fighter-pick-stats.type';

export function formatFighterRecord(stats: FighterPickStats): string {
    return `${String(stats.wins)}-${String(stats.losses)}-${String(stats.draws)}`;
}
