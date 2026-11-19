import type { DateTimeString } from '@/shared/types/branded.type';

import type { PredictedMethod } from '../../config/predicted-methods';

export interface UserPickPrediction {
    predictedWinnerId: number | null;
    predictedMethod: PredictedMethod;
    isWinnerCorrect: boolean | null;
    isMethodCorrect: boolean | null;
    isUnderdogPick: boolean | null;
    xpEarned: number;
    isVoided: boolean;
    resolvedAt: DateTimeString | null;
}
