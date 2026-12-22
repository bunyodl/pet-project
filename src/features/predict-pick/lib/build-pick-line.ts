import type { FightDetailsResponse } from '@/entities/fighter';

import type { PickChoice } from '../types/predict-pick.type';
import { getLastName } from './get-last-name';

export function buildPickLine(
    fight: FightDetailsResponse,
    { winnerId, method }: PickChoice,
): string | null {
    const winner = [fight.fighter1Card, fight.fighter2Card].find(
        ({ id }) => id === winnerId,
    );

    if (!winner || !method) return null;

    return `${getLastName(winner.fullName)} by ${method}`;
}
