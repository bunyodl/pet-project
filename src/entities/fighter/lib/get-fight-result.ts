import type { FightRowResult } from '../types/fight-row-result.type';
import type { FightingRecordFightResponse } from '../types/fighting-record-details-response.type';

/**
 * Fight result from the point of view of the fighter whose page this is:
 * 'W' win, 'L' loss, 'D' draw, 'NC' no contest, 'C' cancelled, null pending.
 */
export function getFightRowResult(
    fight: FightingRecordFightResponse,
    currentFighterId: number,
): FightRowResult {
    const result = fight.result?.toLowerCase();

    if (fight.status === 'cancelled' || result === 'cancelled') {
        return 'C';
    }

    if (result?.includes('no contest') || fight.result === 'NC') {
        return 'NC';
    }

    if (result?.includes('draw')) {
        return 'D';
    }

    if (fight.winnerId === currentFighterId) {
        return 'W';
    }

    if (fight.winnerId && fight.winnerId !== currentFighterId) {
        return 'L';
    }

    return null;
}
