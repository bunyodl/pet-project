import { getEventFightOutcome } from '@/entities/event';
import type { FightDetailsResponse } from '@/entities/fighter';

export const PREDICTION_LOCK_MESSAGE =
    'Predictions are locked — less than 1 hour before event start';

export const PREDICTION_CLOSED_MESSAGE =
    'Predictions are now closed for this event';

export const PREDICTION_FINISHED_MESSAGE = 'The event has finished';

const PREDICTION_LOCK_WINDOW_MS = 60 * 60 * 1000;

export type FightPredictionAvailability = 'open' | 'locked' | 'finished';

/** User-facing copy when predictions cannot be submitted for this fight. */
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

interface EventScheduleParams {
    /** Absolute UTC start instant supplied by the API (`event.startsAt`). */
    startsAt: string | null;
    /** Event wall-clock time (`event.time`). Only its presence matters here. */
    eventTime: string | null;
    now?: Date;
}

interface FightPredictionAvailabilityParams extends EventScheduleParams {
    fight: FightDetailsResponse;
}

/**
 * Instant when predictions lock, derived from the API's absolute start instant.
 *
 * Deliberately not a uniform `startsAt - 1h`: when the start time is TBA
 * (eventTime null), `startsAt` points to the start of the event day and
 * predictions lock right at that instant instead of one hour before it.
 * Returns null when the schedule is unknown (date TBA).
 */
export function getPredictionLockDate(
    startsAt: string | null | undefined,
    eventTime: string | null | undefined,
): Date | null {
    if (!startsAt) return null;

    const eventStart = new Date(startsAt);

    if (Number.isNaN(eventStart.getTime())) return null;

    if (!eventTime) {
        return eventStart;
    }

    return new Date(eventStart.getTime() - PREDICTION_LOCK_WINDOW_MS);
}

/** True when predictions are within one hour of event start or after it has begun. */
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

export function getFightPredictionAvailability({
    fight,
    startsAt,
    eventTime,
    now,
}: FightPredictionAvailabilityParams): FightPredictionAvailability {
    const { resultOutcome } = getEventFightOutcome(fight);

    if (resultOutcome !== 'pending') {
        return 'finished';
    }

    if (isPredictionsLocked({ startsAt, eventTime, now })) {
        return 'locked';
    }

    return 'open';
}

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
