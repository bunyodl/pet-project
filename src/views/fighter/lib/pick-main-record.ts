import type { FightingRecordDetailsResponse } from '@/entities/fighter';

function getTotalFights({ stats }: FightingRecordDetailsResponse): number {
    return stats
        ? stats.wins + stats.losses + stats.draws + stats.noContests
        : 0;
}

export function pickMainRecord(
    records: FightingRecordDetailsResponse[],
): FightingRecordDetailsResponse | undefined {
    return records.reduce<FightingRecordDetailsResponse | undefined>(
        (best, record) =>
            !best || getTotalFights(record) > getTotalFights(best)
                ? record
                : best,
        undefined,
    );
}
