import type { PredictedMethod } from '../config/predicted-methods';

export interface PredictionOutcomeKey {
    predictedWinnerId: number | null;
    predictedMethod: PredictedMethod;
}
