import type { FightingRecordDetailsResponse } from '@/shared/types/fight/fighting-record-details-response.type';

function getTotalFights({ stats }: FightingRecordDetailsResponse): number {
    return stats
        ? stats.wins + stats.losses + stats.draws + stats.noContests
        : 0;
}

function isBetter(
    record: FightingRecordDetailsResponse,
    best: FightingRecordDetailsResponse,
): boolean {
    return record.isPro === best.isPro
        ? getTotalFights(record) > getTotalFights(best)
        : record.isPro;
}

export function pickMainRecord(
    records: FightingRecordDetailsResponse[],
): FightingRecordDetailsResponse | undefined {
    return records.reduce<FightingRecordDetailsResponse | undefined>(
        (best, record) => (!best || isBetter(record, best) ? record : best),
        undefined,
    );
}
