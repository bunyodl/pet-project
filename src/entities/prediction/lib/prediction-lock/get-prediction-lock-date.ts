const PREDICTION_LOCK_WINDOW_MS = 60 * 60 * 1000;

// With the start time TBA, startsAt is the start of the event day and
// predictions lock right at it, not one hour before.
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
