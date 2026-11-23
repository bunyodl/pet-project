import { getPredictionLockDate } from './get-prediction-lock-date';

export interface EventScheduleParams {
    /** Absolute UTC start instant supplied by the API (`event.startsAt`). */
    startsAt: string | null;
    /** Event wall-clock time (`event.time`). Only its presence matters here. */
    eventTime: string | null;
    now?: Date;
}

export function isPredictionsLocked({
    startsAt,
    eventTime,
    now = new Date(),
}: EventScheduleParams): boolean {
    const lockDate = getPredictionLockDate(startsAt, eventTime);

    if (!lockDate) {
        return false;
    }

    return now.getTime() >= lockDate.getTime();
}
