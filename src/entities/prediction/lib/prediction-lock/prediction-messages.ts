import type { FightPredictionAvailability } from './get-fight-prediction-availability';

export const PREDICTION_LOCK_MESSAGE =
    'Predictions are locked — less than 1 hour before event start';

export const PREDICTION_CLOSED_MESSAGE =
    'Predictions are now closed for this event';

export const PREDICTION_FINISHED_MESSAGE = 'The event has finished';

export function getPredictionReadOnlyMessage(
    availability: FightPredictionAvailability,
): string | null {
    if (availability === 'open') {
        return null;
    }

    if (availability === 'finished') {
        return PREDICTION_FINISHED_MESSAGE;
    }

    return PREDICTION_CLOSED_MESSAGE;
}
