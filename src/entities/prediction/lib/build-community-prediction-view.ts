import { getEventFightOutcome } from '@/entities/event';
import type { FightDetailsResponse } from '@/entities/fighter';

import type { PredictedMethod } from '../config/predicted-methods';
import {
    COMMUNITY_PREDICTION_OUTCOME_TEMPLATES,
    type CommunityPredictionOutcomeTemplate,
} from '../model/community-prediction-outcome-templates';
import type {
    CommunityPredictionOutcomeOption,
    CommunityPredictionPhase,
    CommunityPredictionTag,
    CommunityPredictionView,
    CommunityPredictionWinProbability,
} from '../model/community-prediction-view';
import type { CommunityPrediction } from '../types/community-prediction.type';
import type { PredictionOutcomeKey } from '../types/prediction-outcome-key.type';

const TAG_ORDER: readonly CommunityPredictionTag[] = [
    'result',
    'your-pick',
    'community',
];

export interface CommunityPredictionUserPick {
    winnerId: number | null;
    method: PredictedMethod | null;
}

interface BuildCommunityPredictionViewParams {
    fight: FightDetailsResponse;
    prediction: CommunityPrediction | null;
    userPick: CommunityPredictionUserPick | null;
    /** Whether predictions are still open; top-pick highlighting only applies before the fight */
    isPredictionOpen: boolean;
}

/**
 * Lays out the Community Prediction tab for one fight from the API's prediction stats.
 *
 * Every verdict comes from the API: win probability, the top outcomes (ties included),
 * the result outcome and the community accuracy. This function only decides how to
 * display them:
 * - Lists every pickable fighter outcome, including ones nobody voted for. Draw and
 *   No Contest are no longer pickable, so legacy entries for them are skipped.
 * - Before the fight, highlights the API's top outcomes; a single one is featured.
 * - After the result, tags the result, the user's pick and the community pick, dims
 *   everything else and lists tagged cards first.
 *
 * @param params.fight - Fight details with fighter IDs and the published result.
 * @param params.prediction - Community prediction summary, or null when unavailable.
 * @param params.userPick - The signed-in user's saved pick, or null.
 * @param params.isPredictionOpen - True until predictions lock for the fight.
 * @returns The phase, ordered options and win probability for the tab.
 */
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

    const phase = getPhase({ fight, isPredictionOpen });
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

function buildOutcomeOptions({
    fight,
    prediction,
}: Pick<BuildCommunityPredictionViewParams, 'fight' | 'prediction'>) {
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

function getPhase({
    fight,
    isPredictionOpen,
}: Pick<
    BuildCommunityPredictionViewParams,
    'fight' | 'isPredictionOpen'
>): Exclude<CommunityPredictionPhase, 'empty'> {
    if (getEventFightOutcome(fight).resultOutcome !== 'pending')
        return 'result';

    return isPredictionOpen ? 'open' : 'locked';
}

function applyResultTags({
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

/**
 * Grades the user's pick against the API's result outcome. Without a result outcome
 * (e.g. Result Unspecified) the pick can't be graded and is shown neutral.
 */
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

/**
 * Finds the option for an API outcome by winner ID and method, or null when it has
 * none (legacy Draw / No Contest, or a winner who isn't in this fight).
 */
function getOutcomeOptionId({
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

/** Maps the API's win probability onto the fight's cards, whichever order the API uses. */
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

/**
 * Tagged cards first (result, your pick, community), then highlighted, then by votes.
 * Equal votes (including 0) keep the template order, since Array.prototype.sort is stable.
 */
function compareOptions(
    a: CommunityPredictionOutcomeOption,
    b: CommunityPredictionOutcomeOption,
) {
    const tagRank = (option: CommunityPredictionOutcomeOption) => {
        const ranks = option.tags.map(tag => TAG_ORDER.indexOf(tag));
        return ranks.length > 0 ? Math.min(...ranks) : TAG_ORDER.length;
    };

    return (
        tagRank(a) - tagRank(b) ||
        Number(b.isHighlighted) - Number(a.isHighlighted) ||
        b.count - a.count
    );
}
