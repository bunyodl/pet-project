import type { FightingRecordFightResponse } from '@/shared/types/fight/fighting-record-details-response.type';

import type { FightRowResult } from '../types/fight-row-result.type';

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
