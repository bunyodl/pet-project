import type { CommunityPrediction } from '../types/community-prediction.type';

export const SLIGHT_FAVORITE_THRESHOLD_PERCENT = 50;

export const COMMUNITY_SPLIT_HEADLINE = 'The community was split on this one';

interface BuildPredictionOutcomeHeadlineParams {
    hasVotes: boolean;
    prediction: CommunityPrediction | null;
}

export function buildPredictionOutcomeHeadline({
    hasVotes,
    prediction,
}: BuildPredictionOutcomeHeadlineParams) {
    if (!hasVotes || !prediction) {
        return 'Be the first';
    }

    if (prediction.isTied) {
        return COMMUNITY_SPLIT_HEADLINE;
    }

    const { predictedMethod, predictedWinnerName } = prediction;

    let headline: string;

    if (predictedMethod === 'Draw' || predictedMethod === 'No Contest') {
        headline = prediction.predictedMethod ?? 'Be the first';
    } else if (predictedWinnerName && predictedMethod) {
        headline = `${predictedWinnerName} wins by ${predictedMethod}`;
    } else {
        return 'Be the first';
    }

    if (isSlightFavorite(prediction)) {
        return `Slight favorite: ${headline}`;
    }

    return headline;
}

function isSlightFavorite(prediction: CommunityPrediction): boolean {
    if (prediction.outcomes.length === 0) {
        return false;
    }

    const topOutcomePercent = Math.max(
        ...prediction.outcomes.map(outcome => outcome.percentage),
    );

    return topOutcomePercent < SLIGHT_FAVORITE_THRESHOLD_PERCENT;
}
