import { getDateOnlyParts } from '@/shared/utils/date-only/get-date-only-parts';

export interface EventDateTimeSource {
    date: string | null;
    time: string | null;
    startsAt: string | null;
}

export interface EventDateParts {
    year: number;
    month: string;
    day: number;
}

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
