import type { FightDetailsResponse } from '@/entities/fighter';

import type { PredictedMethod } from '../../config/predicted-methods';
import {
    COMMUNITY_PREDICTION_OUTCOME_TEMPLATES,
    type CommunityPredictionOutcomeTemplate,
} from '../../model/community-prediction-outcome-templates';

// Null for legacy Draw / No Contest or a winner who is not in this fight.
export function getOutcomeOptionId({
    fight,
    outcome,
}: {
    fight: FightDetailsResponse;
    outcome: {
        predictedWinnerId: number | null;
        predictedMethod: PredictedMethod | null;
    };
}): string | null {
    const fighter =
        outcome.predictedWinnerId === fight.fighter1Card.id
            ? 'fighter1'
            : outcome.predictedWinnerId === fight.fighter2Card.id
              ? 'fighter2'
              : null;

    if (!fighter || !outcome.predictedMethod) return null;

    return (
        COMMUNITY_PREDICTION_OUTCOME_TEMPLATES.find(
            (template: CommunityPredictionOutcomeTemplate) =>
                template.fighter === fighter &&
                template.method === outcome.predictedMethod,
        )?.id ?? null
    );
}
