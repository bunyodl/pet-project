import type { GetEventFightResponse } from '@/entities/event';

import type { FightSummary } from '../types/fight-summary.type';

const DECISION = 'Decision';

function lastName(fullName: string | null): string {
    const name = (fullName ?? 'TBA').trim();
    return name.split(/\s+/).pop() ?? name;
}

function parseRoundCount(rounds: string | null): number | null {
    const count = Number.parseInt(rounds ?? '', 10);
    return count > 0 ? count : null;
}

export function toFightSummary(
    fight: GetEventFightResponse['fight'],
): FightSummary | null {
    const roundCount = parseRoundCount(fight.rounds);
    const winner =
        fight.winnerId === fight.fighter1.id
            ? 'left'
            : fight.winnerId === fight.fighter2.id
              ? 'right'
              : null;
    if (fight.result !== DECISION || winner === null || roundCount === null) {
        return null;
    }
    return {
        request: { fightId: fight.id, roundCount, winner },
        fighterNames: [
            lastName(fight.fighter1.fullName),
            lastName(fight.fighter2.fullName),
        ],
    };
}
