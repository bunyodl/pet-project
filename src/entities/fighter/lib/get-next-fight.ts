import type {
    FightingRecordDetailsResponse,
    ScheduledFighterFightResponse,
} from '@/shared/types/fight/fighting-record-details-response.type';

import { getFightStart } from './get-fight-start';

export interface NextFight {
    fight: ScheduledFighterFightResponse;
    start: Date;
}

function startOfDay(time: number): number {
    const day = new Date(time);

    return new Date(day.getFullYear(), day.getMonth(), day.getDate()).getTime();
}

export function getNextFight(
    records: FightingRecordDetailsResponse[],
    now: number,
): NextFight | undefined {
    const today = startOfDay(now);

    return records
        .flatMap(record => record.fights?.scheduledFights ?? [])
        .flatMap(fight => {
            const start = getFightStart(fight);

            return start && start.getTime() >= today ? [{ fight, start }] : [];
        })
        .sort((a, b) => a.start.getTime() - b.start.getTime())[0];
}
