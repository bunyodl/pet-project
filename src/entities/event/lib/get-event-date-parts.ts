import { getDateOnlyParts } from '@/shared/utils/date-only/get-date-only-parts';

export interface EventDateTimeSource {
    date: string | null;
    /** Event start time as recorded by the API; null when the start time is TBA. */
    time: string | null;
    /** Absolute start instant in UTC. When `time` is null it only marks the event day. */
    startsAt: string | null;
}

export interface EventDateParts {
    year: number;
    month: string;
    day: number;
}

/**
 * Year/short-month/day of an event's start in the viewer's timezone, for the
 * date badge. Falls back to the announced calendar date when the start time is
 * TBA, so the badge day always matches what formatEventDateTime shows.
 *
 * `timeZone` overrides the runtime timezone (used in tests).
 */
export function getEventDateParts(
    event: EventDateTimeSource,
    timeZone?: string,
): EventDateParts | null {
    if (event.time && event.startsAt) {
        const instant = new Date(event.startsAt);

        if (!Number.isNaN(instant.getTime())) {
            const formatted = new Intl.DateTimeFormat('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                timeZone,
            }).formatToParts(instant);

            const partValue = (type: Intl.DateTimeFormatPartTypes) =>
                formatted.find(part => part.type === type)?.value;

            const year = Number(partValue('year'));
            const month = partValue('month');
            const day = Number(partValue('day'));

            if (month && !Number.isNaN(year) && !Number.isNaN(day)) {
                return { year, month, day };
            }
        }
    }

    return getDateOnlyParts(event.date);
}
