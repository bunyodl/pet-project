import { parseDateOnly } from '@/shared/lib/dates/parse-date-only';

const PREDICTION_LOCK_WINDOW_MS = 60 * 60 * 1000;

export interface PredictionLockSource {
    date: string | null;
    time: string | null;
    startsAt: string | null;
}

export function getPredictionLockDate({ date, time, startsAt }: PredictionLockSource): Date | null {
    const instant = time && startsAt ? Date.parse(startsAt) : Number.NaN;

    if (Number.isNaN(instant)) {
        return parseDateOnly(date);
    }

    return new Date(instant - PREDICTION_LOCK_WINDOW_MS);
}
