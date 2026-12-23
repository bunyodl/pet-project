import { type EventDetailsResponse, groupFightCards } from '@/entities/event';

import { formatShortName } from '@/shared/lib/strings/format-short-name';
import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';
import type { FightFighterCardResponse } from '@/shared/types/fight/fight-fighter-card-response.type';

import type { ResultFighter, ResultRowData } from '../types/result-row-data.type';
import { formatMethod } from './format-method';

const ROW_COUNT = 3;

function toFighter(card: FightFighterCardResponse): ResultFighter {
    return {
        slug: card.slug,
        name: formatShortName(card.fullName),
        imageUri: card.fightPicURI,
    };
}

function toRow(fight: FightDetailsResponse, eventName: string): ResultRowData | null {
    const { fighter1Card, fighter2Card, winnerId } = fight;
    if (winnerId === null) {
        return null;
    }
    const first = winnerId === fighter1Card.id;
    if (!first && winnerId !== fighter2Card.id) {
        return null;
    }

    return {
        id: fight.id,
        winner: toFighter(first ? fighter1Card : fighter2Card),
        loser: toFighter(first ? fighter2Card : fighter1Card),
        method: formatMethod(fight, eventName),
    };
}

export function toResultRows(event: EventDetailsResponse): ResultRowData[] {
    const fights = groupFightCards({ fightCards: event.fightCards })[0]?.fights ?? [];

    return fights
        .map(fight => toRow(fight, event.name))
        .filter((row): row is ResultRowData => row !== null)
        .slice(0, ROW_COUNT);
}
