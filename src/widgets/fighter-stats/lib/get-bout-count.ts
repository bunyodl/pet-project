import type { FightingRecordDetailsResponse } from '@/entities/fighter';

export function getBoutCount(record: FightingRecordDetailsResponse): number {
    const fights = record.isPro
        ? record.fights?.proFights
        : record.fights?.amateurFights;

    return fights?.length ?? 0;
}
