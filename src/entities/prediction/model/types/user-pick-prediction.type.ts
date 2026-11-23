import type { Prediction } from '../../types/prediction.type';

export interface UserPickPrediction
    extends Pick<
        Prediction,
        | 'predictedWinnerId'
        | 'predictedMethod'
        | 'isWinnerCorrect'
        | 'isMethodCorrect'
        | 'isUnderdogPick'
        | 'xpEarned'
        | 'resolvedAt'
    > {
    isVoided: boolean;
}
