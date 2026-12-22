import type { FightingRecordFightResponse } from '@/shared/types/fight/fighting-record-details-response.type';

import { compareDateOnly } from './compare-date-only';

export function sortFightsByDateDesc<
    T extends Pick<FightingRecordFightResponse, 'date'>,
>(fights: T[]): T[] {
    return [...fights].sort((a, b) => compareDateOnly(b.date, a.date));
}
