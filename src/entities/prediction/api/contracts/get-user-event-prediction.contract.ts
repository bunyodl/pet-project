import type { UserEventPrediction } from '../../types/user-event-prediction.type';

export interface GetUserEventPredictionResponse {
    eventId: number;
    predictions: UserEventPrediction[];
}
