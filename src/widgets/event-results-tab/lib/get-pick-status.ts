import type { UserEventPrediction } from '@/entities/prediction';

import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

export function getPickStatus(
    fight: FightDetailsResponse,
    predictions: UserEventPrediction[] | undefined,
): 'right' | 'wrong' | undefined {
    const pick = predictions?.find(item => item.fightId === fight.id);

    if (!pick || pick.predictedWinnerId === null || fight.winnerId === null) {
        return undefined;
    }

    return pick.predictedWinnerId === fight.winnerId ? 'right' : 'wrong';
}
