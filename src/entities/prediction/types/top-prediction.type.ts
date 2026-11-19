import type { PredictedMethod } from '../config/predicted-methods';

export interface TopPrediction {
    predictedWinnerId: number | null;
    predictedMethod: PredictedMethod;
    count: number;
    percentage: number;
    /** True when multiple outcomes share the highest vote count and no majority exists. */
    isTied: boolean;
}
