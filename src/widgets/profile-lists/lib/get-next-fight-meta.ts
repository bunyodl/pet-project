import { getFightStart } from '@/entities/fighter';

import type { FightingRecordDetailsResponse } from '@/shared/types/fight/fighting-record-details-response.type';

import { countDaysUntil } from './count-days-until';

const SHORT_DAY: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
};

export function getNextFightMeta(
    records: FightingRecordDetailsResponse[],
    now: number,
): string | null {
    const next = records
        .flatMap(record => record.fights?.scheduledFights ?? [])
        .map(fight => ({ fight, start: getFightStart(fight) }))
        .filter(
            (entry): entry is typeof entry & { start: Date } =>
                entry.start !== null && countDaysUntil(entry.start, now) >= 0,
        )
        .sort((a, b) => a.start.getTime() - b.start.getTime())[0];
    if (!next) {
        return null;
    }

    const day = new Intl.DateTimeFormat('en-US', SHORT_DAY).format(next.start);
    return `Fights ${day} at ${next.fight.eventName}`;
}
