import type { PredictedMethod } from '../config/predicted-methods';

interface FormatPredictedOutcomeTextParams {
    predictedMethod: PredictedMethod;
    predictedWinnerName?: string;
}

export function formatPredictedOutcomeText({
    predictedMethod,
    predictedWinnerName,
}: FormatPredictedOutcomeTextParams): string {
    if (predictedMethod === 'Draw' || predictedMethod === 'No Contest') {
        return predictedMethod;
    }

    if (predictedWinnerName) {
        return `${predictedWinnerName} win by ${predictedMethod}`;
    }

    return `Win by ${predictedMethod}`;
}

export function formatYourPickLabel(
    params: FormatPredictedOutcomeTextParams,
): string {
    return `Your Pick: ${formatPredictedOutcomeText(params)}`;
}

export function formatUserPickLabel(method: PredictedMethod): string {
    return `You pick: ${formatPredictedOutcomeText({ predictedMethod: method })}`;
}
