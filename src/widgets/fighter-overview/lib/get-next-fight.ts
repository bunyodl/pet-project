import type {
    FightingRecordDetailsResponse,
    ScheduledFighterFightResponse,
} from '@/shared/types/fight/fighting-record-details-response.type';

import { getFightStart } from './get-fight-start';

function startOfDay(time: number): number {
    const day = new Date(time);

    return new Date(day.getFullYear(), day.getMonth(), day.getDate()).getTime();
}

export function getNextFight(
    records: FightingRecordDetailsResponse[],
    now: number,
): ScheduledFighterFightResponse | undefined {
    const today = startOfDay(now);

    return records
        .flatMap(record => record.fights?.scheduledFights ?? [])
        .flatMap(fight => {
            const start = getFightStart(fight)?.getTime();

            return start !== undefined && start >= today
                ? [{ fight, start }]
                : [];
        })
        .sort((a, b) => a.start - b.start)[0]?.fight;
}
