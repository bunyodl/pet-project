import { getPredictionLockDate } from './get-prediction-lock-date';

export interface EventScheduleParams {
    startsAt: string | null;
    eventTime: string | null;
    eventDate: string | null;
    now?: Date;
}

export function isPredictionsLocked({
    startsAt,
    eventTime,
    eventDate,
    now = new Date(),
}: EventScheduleParams): boolean {
    const lockDate = getPredictionLockDate({ date: eventDate, time: eventTime, startsAt });

    if (!lockDate) {
        return false;
    }

    return now.getTime() >= lockDate.getTime();
}
