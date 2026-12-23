import { type EventDetailsResponse, groupFightCards } from '@/entities/event';

import { formatShortName } from '@/shared/lib/strings/format-short-name';
import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';
import type { FightFighterCardResponse } from '@/shared/types/fight/fight-fighter-card-response.type';

import type { WeekFighter } from '../types/week-fighter.type';
import { formatWeekday } from './format-weekday';

const FIGHT_COUNT = 2;
const JOINER = ' · ';

interface WeekFighterInput {
    fightId: number;
    card: FightFighterCardResponse;
    other: FightFighterCardResponse;
    when: string;
}

function toWeekFighter({ fightId, card, other, when }: WeekFighterInput): WeekFighter {
    return {
        key: `${fightId}-${card.id}`,
        slug: card.slug,
        name: card.fullName,
        imageUri: card.fightPicURI,
        record: card.recordBeforeFight,
        opponent: formatShortName(other.fullName),
        when,
    };
}

function toPair(fight: FightDetailsResponse, when: string): WeekFighter[] {
    const { id, fighter1Card, fighter2Card } = fight;

    return [
        toWeekFighter({ fightId: id, card: fighter1Card, other: fighter2Card, when }),
        toWeekFighter({ fightId: id, card: fighter2Card, other: fighter1Card, when }),
    ];
}

export function toWeekFighters(event: EventDetailsResponse): WeekFighter[] {
    const fights = groupFightCards({ fightCards: event.fightCards })[0]?.fights ?? [];
    const when = [event.name, formatWeekday(event.date)].filter(Boolean).join(JOINER);

    return fights.slice(0, FIGHT_COUNT).flatMap(fight => toPair(fight, when));
}
