import type { UserPicksFight } from '@/entities/prediction';

import {
    NO_POINTS,
    NO_WINNER_METHODS,
    UNDERDOG_NOTE,
    UNKNOWN_NAME,
} from '../config/recap-bouts-config';
import type { BoutRowData } from '../types/bout-row.type';

function lastName(fullName: string | null): string {
    const name = fullName?.trim();
    return name ? (name.split(/\s+/).pop() ?? name) : UNKNOWN_NAME;
}

function fighterById(fight: UserPicksFight, id: number | null) {
    if (id === fight.fighter1Card.id) return fight.fighter1Card;
    return id === fight.fighter2Card.id ? fight.fighter2Card : null;
}

function resultLine(fight: UserPicksFight, right: boolean): string {
    const winner = fighterById(fight, fight.winnerId);
    const round =
        fight.finishedAtRound === null
            ? null
            : `R${String(fight.finishedAtRound)}`;
    const method = [fight.fightResult, round].filter(Boolean).join(', ');
    const underdog = right && fight.prediction.isUnderdogPick;

    return [
        winner ? `${lastName(winner.fullName)} won` : null,
        method || null,
        underdog ? UNDERDOG_NOTE : null,
    ]
        .filter(Boolean)
        .join(' · ');
}

export function buildBoutRow(fight: UserPicksFight): BoutRowData {
    const { prediction } = fight;
    const right = prediction.isWinnerCorrect === true;
    const picked = fighterById(fight, prediction.predictedWinnerId);
    const method = prediction.predictedMethod;

    return {
        id: fight.id,
        right,
        pick: NO_WINNER_METHODS.has(method)
            ? method
            : `${lastName(picked?.fullName ?? null)} by ${method}`,
        result: resultLine(fight, right),
        xp: right ? `+${String(prediction.xpEarned)}` : NO_POINTS,
    };
}
