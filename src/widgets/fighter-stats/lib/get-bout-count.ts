import type { FightingRecordDetailsResponse } from '@/shared/types/fight/fighting-record-details-response.type';

export function getBoutCount(record: FightingRecordDetailsResponse): number {
    const fights = record.isPro
        ? record.fights?.proFights
        : record.fights?.amateurFights;

    return fights?.length ?? 0;
}
