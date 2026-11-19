import type { MethodPrediction } from '../types/community-prediction.type';

/**
 * Builds progress rows for the supported prediction methods.
 *
 * Missing methods are included with 0% values so the UI can render a stable set
 * of rows even when the API has no votes for a method.
 *
 * @param predictionMethods - Optional method predictions returned by the API.
 * @returns KO/TKO, Decision, and Submission rows populated with available percentages.
 */
export function buildPredictionProgressRowData(
    predictionMethods: MethodPrediction[] | undefined,
): MethodPrediction[] {
    const methodPredictions: MethodPrediction[] = [
        {
            method: 'KO/TKO',
            fighter1Percent: 0,
            fighter2Percent: 0,
        },
        {
            method: 'Decision',
            fighter1Percent: 0,
            fighter2Percent: 0,
        },
        {
            method: 'Submission',
            fighter1Percent: 0,
            fighter2Percent: 0,
        },
    ];

    predictionMethods?.forEach(predictionMethod => {
        const methodPrediction = methodPredictions.find(
            ({ method }) => method === predictionMethod.method,
        );
        if (!methodPrediction) return;

        methodPrediction.fighter1Percent = predictionMethod.fighter1Percent;
        methodPrediction.fighter2Percent = predictionMethod.fighter2Percent;
    });

    return methodPredictions;
}
