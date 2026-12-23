import type { GetEventFightResponse } from '@/entities/event';

import { getLastName } from '@/shared/lib/strings/get-last-name';

import type { FightSummary } from '../types/fight-summary.type';

const DECISION = 'Decision';

function parseRoundCount(rounds: string | null): number | null {
    const count = Number.parseInt(rounds ?? '', 10);
    return count > 0 ? count : null;
}

function winnerSide(fight: GetEventFightResponse['fight']): 'left' | 'right' | null {
    if (fight.winnerId === fight.fighter1.id) {
        return 'left';
    }
    if (fight.winnerId === fight.fighter2.id) {
        return 'right';
    }
    return null;
}

export function toFightSummary(fight: GetEventFightResponse['fight']): FightSummary | null {
    const roundCount = parseRoundCount(fight.rounds);
    const winner = winnerSide(fight);
    if (fight.result !== DECISION || winner === null || roundCount === null) {
        return null;
    }
    return {
        request: { fightId: fight.id, roundCount, winner },
        fighterNames: [getLastName(fight.fighter1.fullName), getLastName(fight.fighter2.fullName)],
    };
}
