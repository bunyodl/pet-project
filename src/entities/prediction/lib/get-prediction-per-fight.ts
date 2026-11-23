import type { PredictedMethod } from '../config/predicted-methods';
import type {
    CommunityPrediction,
    MethodPrediction,
} from '../types/community-prediction.type';
import type { FightPredictionSummary } from '../types/fight-prediction-summary.type';

interface GetPredictionPerFightParams {
    predictionsStats: FightPredictionSummary[];
    fightId: number;
}

export function getPredictionPerFight({
    predictionsStats,
    fightId,
}: GetPredictionPerFightParams): CommunityPrediction | null {
    const fightPrediction = predictionsStats.find(pS => pS.fightId === fightId);
    if (!fightPrediction) return null;

    const {
        predictionStats: {
            totalPredictions,
            topPrediction,
            winProbability,
            topOutcomes,
            resultOutcome,
            communityAccuracy,
        },
    } = fightPrediction;

    const predictedWinnerName =
        topPrediction?.predictedWinnerId === fightPrediction.fighter1Id
            ? fightPrediction.fighter1Name
            : topPrediction?.predictedWinnerId === fightPrediction.fighter2Id
              ? fightPrediction.fighter2Name
              : null;

    const methodsMap = new Map<PredictedMethod, MethodPrediction>();

    for (const outcome of fightPrediction.predictionStats.outcomes) {
        const key = outcome.predictedMethod;
        const initialPrediction: MethodPrediction = {
            method: key,
            fighter1Percent: 0,
            fighter2Percent: 0,
        };
        const current = methodsMap.get(key) ?? initialPrediction;

        if (outcome.predictedWinnerId === fightPrediction.fighter1Id) {
            current.fighter1Percent += outcome.percentage;
        }

        if (outcome.predictedWinnerId === fightPrediction.fighter2Id) {
            current.fighter2Percent += outcome.percentage;
        }

        methodsMap.set(key, current);
    }

    const methods = Array.from(methodsMap.values());

    return {
        fightId: fightId,
        totalVotes: totalPredictions,
        predictedWinnerName: predictedWinnerName,
        predictedMethod: topPrediction?.predictedMethod ?? null,
        isTied: topPrediction?.isTied ?? false,
        methods,
        outcomes: fightPrediction.predictionStats.outcomes,
        fighter1Id: fightPrediction.fighter1Id,
        fighter2Id: fightPrediction.fighter2Id,
        winProbability: winProbability ?? null,
        topOutcomes: topOutcomes ?? [],
        resultOutcome: resultOutcome ?? null,
        communityAccuracy: communityAccuracy ?? null,
    };
}
