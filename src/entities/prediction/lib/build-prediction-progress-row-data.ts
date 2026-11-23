import type { MethodPrediction } from '../types/community-prediction.type';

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
