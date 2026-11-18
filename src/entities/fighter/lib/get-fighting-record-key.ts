import type { FightingRecordDetailsResponse } from '../types/fighting-record-details-response.type';

/**
 * Generate a unique key for a fighting record based on discipline and pro status.
 * Used to identify and select fighting records across the fighter detail UI.
 */
export function getFightingRecordKey(
    record: FightingRecordDetailsResponse,
): string {
    return `${record.isPro ? 'Pro' : 'Amateur'} ${record.discipline}`;
}
