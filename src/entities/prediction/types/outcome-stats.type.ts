import type { PredictedMethod } from '../config/predicted-methods';

export interface OutcomeStats {
    predictedWinnerId: number | null;
    predictedMethod: PredictedMethod;
    count: number;
    percentage: number;
}
