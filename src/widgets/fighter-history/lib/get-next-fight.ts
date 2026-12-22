import { parseDateOnly } from '@/shared/lib/dates/parse-date-only';
import type {
    FightingRecordDetailsResponse,
    ScheduledFighterFightResponse,
} from '@/shared/types/fight/fighting-record-details-response.type';

export type NextFight = { fight: ScheduledFighterFightResponse; start: Date };

function getFightStart({
    startsAt,
    date,
}: ScheduledFighterFightResponse): Date | null {
    const instant = startsAt ? new Date(startsAt) : null;

    return instant && !Number.isNaN(instant.getTime())
        ? instant
        : parseDateOnly(date);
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
