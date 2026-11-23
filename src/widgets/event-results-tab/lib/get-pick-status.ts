import type { FightDetailsResponse } from '@/entities/fighter';
import type { UserEventPrediction } from '@/entities/prediction';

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
