import { getFightRowResult, sortFightsByDateDesc } from '@/entities/fighter';

import { parseDateOnly } from '@/shared/lib/dates/parse-date-only';
import type {
    CancelledFightingRecordFightResponse,
    FightingRecordDetailsResponse,
    FightingRecordFightResponse,
} from '@/shared/types/fight/fighting-record-details-response.type';

import type { HistoryLevel, HistoryRow } from '../types/history.type';
import { formatFightMethod } from './format-fight-method';

export type FighterHistory = Record<HistoryLevel, HistoryRow[]>;

const PAST_BOUT_TITLE_FLAG_FROM_API = false;

function toRegularFight(
    fight: CancelledFightingRecordFightResponse,
): FightingRecordFightResponse {
    return { ...fight, weight: fight.weight ?? null };
}

function toRow(
    fight: FightingRecordFightResponse,
    fighterId: number,
): HistoryRow {
    return {
        id: fight.id,
        result: getFightRowResult(fight, fighterId),
        opponentName: fight.opponentName,
        isForTitle: PAST_BOUT_TITLE_FLAG_FROM_API,
        method: formatFightMethod(fight),
        eventName: fight.eventName,
        eventSlug: fight.eventSlug,
        date: parseDateOnly(fight.date),
    };
}

export function buildHistory(
    records: FightingRecordDetailsResponse[],
    mainRecord: FightingRecordDetailsResponse | undefined,
): FighterHistory {
    const history: FighterHistory = { pro: [], amateur: [] };
    if (!mainRecord) return history;

    const byId = new Map<number, FightingRecordFightResponse>();
    for (const record of records) {
        if (record.discipline !== mainRecord.discipline || !record.fights) {
            continue;
        }
        const { proFights, amateurFights, cancelledFights } = record.fights;
        for (const fight of [
            ...proFights,
            ...amateurFights,
            ...cancelledFights.map(toRegularFight),
        ]) {
            byId.set(fight.id, fight);
        }
    }

    for (const fight of sortFightsByDateDesc([...byId.values()])) {
        history[fight.isPro ? 'pro' : 'amateur'].push(
            toRow(fight, mainRecord.fighterId),
        );
    }

    return history;
}
