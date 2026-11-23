import type { FightDetailsResponse } from '@/entities/fighter';

import { COMMUNITY_PREDICTION_OUTCOME_TEMPLATES } from '../../model/community-prediction-outcome-templates';
import type { CommunityPredictionOutcomeOption } from '../../model/community-prediction-view';
import type { CommunityPrediction } from '../../types/community-prediction.type';
import { getOutcomeOptionId } from './get-outcome-option-id';

export function buildOutcomeOptions({
    fight,
    prediction,
}: {
    fight: FightDetailsResponse;
    prediction: CommunityPrediction | null;
}) {
    const options: CommunityPredictionOutcomeOption[] =
        COMMUNITY_PREDICTION_OUTCOME_TEMPLATES.map(template => ({
            ...template,
            count: 0,
            percent: 0,
            percentLabel: '0%',
            isHighlighted: false,
            isDimmed: false,
            tags: [],
            pickGrade: null,
        }));

    for (const outcome of prediction?.outcomes ?? []) {
        const optionId = getOutcomeOptionId({ fight, outcome });
        const option = options.find(candidate => candidate.id === optionId);

        if (!option) continue;

        option.count = outcome.count;
        option.percent = outcome.percentage;
        option.percentLabel = `${String(outcome.percentage)}%`;
    }

    return options;
}
