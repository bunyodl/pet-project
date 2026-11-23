import type { FightDetailsResponse } from '@/entities/fighter';

import type { CommunityPredictionOutcomeOption } from '../../model/community-prediction-view';
import type { CommunityPrediction } from '../../types/community-prediction.type';
import type { PredictionOutcomeKey } from '../../types/prediction-outcome-key.type';
import type { CommunityPredictionUserPick } from './community-prediction-user-pick';
import { getOutcomeOptionId } from './get-outcome-option-id';

// Without a result outcome (Result Unspecified) the pick is shown neutral.
function getPickGrade({
    resultOutcome,
    isResultOption,
}: {
    resultOutcome: PredictionOutcomeKey | null;
    isResultOption: boolean;
}): CommunityPredictionOutcomeOption['pickGrade'] {
    if (!resultOutcome) return 'ungraded';

    return isResultOption ? 'correct' : 'wrong';
}

export function applyResultTags({
    fight,
    prediction,
    options,
    userPick,
}: {
    fight: FightDetailsResponse;
    prediction: CommunityPrediction;
    options: CommunityPredictionOutcomeOption[];
    userPick: CommunityPredictionUserPick | null;
}) {
    const resultOptionId = prediction.resultOutcome
        ? getOutcomeOptionId({ fight, outcome: prediction.resultOutcome })
        : null;
    const pickOptionId = userPick
        ? getOutcomeOptionId({
              fight,
              outcome: {
                  predictedWinnerId: userPick.winnerId,
                  predictedMethod: userPick.method,
              },
          })
        : null;
    // A tied community (more than one top outcome) has no single pick to tag
    const [singleTopOutcome] = prediction.topOutcomes;
    const communityOptionId =
        prediction.topOutcomes.length === 1 && singleTopOutcome
            ? getOutcomeOptionId({ fight, outcome: singleTopOutcome })
            : null;

    for (const option of options) {
        if (option.id === resultOptionId) option.tags.push('result');
        if (option.id === pickOptionId) {
            option.tags.push('your-pick');
            option.pickGrade = getPickGrade({
                resultOutcome: prediction.resultOutcome,
                isResultOption: option.id === resultOptionId,
            });
        }
        if (option.id === communityOptionId) option.tags.push('community');

        option.isDimmed = option.tags.length === 0;
    }
}
