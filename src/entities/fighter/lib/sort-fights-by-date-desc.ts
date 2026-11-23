import { compareDateOnly } from '@/shared/utils/date-only/compare-date-only';

import type { FightingRecordFightResponse } from '../types/fighting-record-details-response.type';

export function sortFightsByDateDesc<
    T extends Pick<FightingRecordFightResponse, 'date'>,
>(fights: T[]): T[] {
    return [...fights].sort((a, b) => compareDateOnly(b.date, a.date));
}
