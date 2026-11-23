import type { FightingRecordDetailsResponse } from '../types/fighting-record-details-response.type';

export function getFightingRecordKey(
    record: FightingRecordDetailsResponse,
): string {
    return `${record.isPro ? 'Pro' : 'Amateur'} ${record.discipline}`;
}
