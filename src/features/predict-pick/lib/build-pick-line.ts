import { getLastName } from '@/shared/lib/strings/get-last-name';
import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

import type { PickChoice } from '../types/predict-pick.type';

export function buildPickLine(
    fight: FightDetailsResponse,
    { winnerId, method }: PickChoice,
): string | null {
    const winner = [fight.fighter1Card, fight.fighter2Card].find(({ id }) => id === winnerId);

    if (!winner || !method) {
        return null;
    }

    return `${getLastName(winner.fullName)} by ${method}`;
}
