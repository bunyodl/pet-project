import { getLastName } from '@/shared/lib/strings/get-last-name';
import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

import type { PickChoice } from '../types/predict-pick.type';
import { buildPickLine } from './build-pick-line';

export function buildCtaLabel(fight: FightDetailsResponse, choice: PickChoice): string {
    const pickLine = buildPickLine(fight, choice);
    if (pickLine) {
        return `Lock In ${pickLine}`;
    }

    const winner = [fight.fighter1Card, fight.fighter2Card].find(
        ({ id }) => id === choice.winnerId,
    );

    return winner ? `Lock In ${getLastName(winner.fullName)}` : 'Lock In';
}
