import type { PredictedMethod } from '../../config/predicted-methods';
import type { Prediction } from '../../types/prediction.type';

export interface UpdatePredictionRequest {
    predictedWinnerId?: number | null;
    predictedMethod: PredictedMethod;
}

export interface UpdatePredictionResponse {
    updatedPrediction: Prediction;
}
