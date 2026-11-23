import type { PredictedMethod } from '../../config/predicted-methods';

export interface CommunityPredictionUserPick {
    winnerId: number | null;
    method: PredictedMethod | null;
}
