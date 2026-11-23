import type { FightDetailsResponse } from '@/entities/fighter';

import type { CommunityPredictionWinProbability } from '../../model/community-prediction-view';
import type { CommunityPrediction } from '../../types/community-prediction.type';

// The API may list the two fighters in either order.
export function getWinProbability({
    fight,
    prediction,
}: {
    fight: FightDetailsResponse;
    prediction: CommunityPrediction;
}): CommunityPredictionWinProbability | null {
    const { winProbability, fighter1Id, fighter2Id } = prediction;
    if (!winProbability) return null;

    if (
        fighter1Id === fight.fighter1Card.id &&
        fighter2Id === fight.fighter2Card.id
    ) {
        return {
            fighter1Percent: winProbability.fighter1Percentage,
            fighter2Percent: winProbability.fighter2Percentage,
        };
    }

    if (
        fighter1Id === fight.fighter2Card.id &&
        fighter2Id === fight.fighter1Card.id
    ) {
        return {
            fighter1Percent: winProbability.fighter2Percentage,
            fighter2Percent: winProbability.fighter1Percentage,
        };
    }

    return null;
}
