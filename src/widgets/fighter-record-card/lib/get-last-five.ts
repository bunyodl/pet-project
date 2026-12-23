import { getFightRowResult, sortFightsByDateDesc } from '@/entities/fighter';

import type { FightingRecordDetailsResponse } from '@/shared/types/fight/fighting-record-details-response.type';

const LAST_COUNT = 5;

export interface LastResult {
    id: number;
    result: 'W' | 'L' | 'D' | 'NC';
}

export function getLastFive(record: FightingRecordDetailsResponse): LastResult[] {
    const results: LastResult[] = [];

    for (const fight of sortFightsByDateDesc(record.fights?.proFights ?? [])) {
        const result = getFightRowResult(fight, record.fighterId);
        if (result && result !== 'C') {
            results.push({ id: fight.id, result });
        }
        if (results.length === LAST_COUNT) {
            break;
        }
    }

    return results;
}
