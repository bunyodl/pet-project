import type { PredictedMethod } from '../config/predicted-methods';

export interface UserEventPrediction {
    predictionId: number;
    fightId: number;
    predictedWinnerId: number | null;
    predictedMethod: PredictedMethod;
}
