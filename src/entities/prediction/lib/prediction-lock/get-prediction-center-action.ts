import type { FightPredictionAvailability } from './get-fight-prediction-availability';

export type PredictionCenterAction =
    | 'predict'
    | 'edit'
    | 'pick-readonly'
    | 'locked'
    | 'vs';

interface GetPredictionCenterActionParams {
    isToggleOn: boolean;
    availability: FightPredictionAvailability;
    hasSavedPrediction: boolean;
}

export function getPredictionCenterAction({
    isToggleOn,
    availability,
    hasSavedPrediction,
}: GetPredictionCenterActionParams): PredictionCenterAction {
    if (!isToggleOn || availability === 'finished') {
        return 'vs';
    }

    if (availability === 'locked') {
        return hasSavedPrediction ? 'pick-readonly' : 'locked';
    }

    return hasSavedPrediction ? 'edit' : 'predict';
}
