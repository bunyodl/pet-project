import type { PredictedMethod } from '../config/predicted-methods';

export interface TopPrediction {
    predictedWinnerId: number | null;
    predictedMethod: PredictedMethod;
    count: number;
    percentage: number;
    isTied: boolean;
}
