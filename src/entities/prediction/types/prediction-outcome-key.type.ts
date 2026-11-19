import type { PredictedMethod } from '../config/predicted-methods';

/** Identifies one prediction outcome: a winner (null for Draw / No Contest) and a method. */
export interface PredictionOutcomeKey {
    predictedWinnerId: number | null;
    predictedMethod: PredictedMethod;
}
