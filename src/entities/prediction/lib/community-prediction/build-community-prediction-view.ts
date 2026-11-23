import type { FightDetailsResponse } from '@/entities/fighter';

import type {
    CommunityPredictionOutcomeOption,
    CommunityPredictionView,
} from '../../model/community-prediction-view';
import type { CommunityPrediction } from '../../types/community-prediction.type';
import { applyResultTags } from './apply-result-tags';
import { buildOutcomeOptions } from './build-outcome-options';
import type { CommunityPredictionUserPick } from './community-prediction-user-pick';
import { compareOptions } from './compare-options';
import { getCommunityPhase } from './get-community-phase';
import { getOutcomeOptionId } from './get-outcome-option-id';
import { getWinProbability } from './get-win-probability';

interface BuildCommunityPredictionViewParams {
    fight: FightDetailsResponse;
    prediction: CommunityPrediction | null;
    userPick: CommunityPredictionUserPick | null;
    /** Top-pick highlighting only applies while predictions are open */
    isPredictionOpen: boolean;
}

// Every verdict comes from the API; this only decides how to display it.
export function buildCommunityPredictionView({
    fight,
    prediction,
    userPick,
    isPredictionOpen,
}: BuildCommunityPredictionViewParams): CommunityPredictionView {
    const options = buildOutcomeOptions({ fight, prediction });
    const hasFighterVotes = options.some(option => option.count > 0);

    if (!prediction || !hasFighterVotes) {
        return {
            phase: 'empty',
            featuredOption: null,
            fighterOptions: [],
            winProbability: null,
        };
    }

    const phase = getCommunityPhase({ fight, isPredictionOpen });
    const topOptionIds = prediction.topOutcomes
        .map(outcome => getOutcomeOptionId({ fight, outcome }))
        .filter(id => id !== null);

    if (phase === 'result') {
        applyResultTags({ fight, prediction, options, userPick });
    }

    let featuredOption: CommunityPredictionOutcomeOption | null = null;

    if (phase === 'open') {
        for (const option of options) {
            option.isHighlighted = topOptionIds.includes(option.id);
        }

        if (topOptionIds.length === 1) {
            featuredOption =
                options.find(option => option.id === topOptionIds[0]) ?? null;
        }
    }

    return {
        phase,
        featuredOption,
        fighterOptions: options
            .filter(option => option !== featuredOption)
            .sort(compareOptions),
        winProbability:
            phase === 'result'
                ? null
                : getWinProbability({ fight, prediction }),
    };
}
