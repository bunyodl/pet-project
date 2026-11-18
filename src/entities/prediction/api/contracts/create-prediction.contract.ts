import type { PredictedMethod } from '../../config/predicted-methods';
import type { Prediction } from '../../types/prediction.type';

export interface CreatePredictionRequest {
    fightId: number;
    predictedWinnerId?: number | null;
    predictedMethod: PredictedMethod;
}

export interface CreatePredictionResponse {
    createdPrediction: Prediction;
}
