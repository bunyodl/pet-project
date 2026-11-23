import { getPredictionLockDate } from './get-prediction-lock-date';

export interface EventScheduleParams {
    startsAt: string | null;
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
