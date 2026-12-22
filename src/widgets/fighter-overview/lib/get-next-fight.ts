import type {
    FightingRecordDetailsResponse,
    ScheduledFighterFightResponse,
} from '@/entities/fighter';

function getStart(fight: ScheduledFighterFightResponse): string {
    return fight.startsAt ?? fight.date ?? '';
}

export function getNextFight(
    records: FightingRecordDetailsResponse[],
): ScheduledFighterFightResponse | undefined {
    return records
        .flatMap(record => record.fights?.scheduledFights ?? [])
        .filter(fight => getStart(fight) !== '')
        .sort((a, b) => getStart(a).localeCompare(getStart(b)))[0];
}
