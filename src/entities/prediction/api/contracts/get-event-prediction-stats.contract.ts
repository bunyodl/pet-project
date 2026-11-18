import type { FightPredictionSummary } from '../../types/fight-prediction-summary.type';

export interface GetEventPredictionStatsResponse {
    eventId: number;
    fights: FightPredictionSummary[];
}
