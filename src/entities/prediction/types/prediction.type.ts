import type { DateTimeString } from '@/shared/types/branded.type';
import type { Timestamps } from '@/shared/types/timestamps.type';

import type { PredictedMethod } from '../config/predicted-methods';

export interface Prediction extends Timestamps {
    id: number;
    userId: number | null;
    eventId: number;
    fightId: number;
    predictedWinnerId: number | null;
    predictedMethod: PredictedMethod;
    isWinnerCorrect: boolean | null;
    isMethodCorrect: boolean | null;
    isUnderdogPick: boolean | null;
    xpEarned: number;
    resolvedAt: DateTimeString | null;
    voidedAt: DateTimeString | null;
}
