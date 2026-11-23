import { parseDateOnly } from '@/shared/lib/dates/parse-date-only';

const DAY_FORMAT: Intl.DateTimeFormatOptions = {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
};
const TIME_FORMAT: Intl.DateTimeFormatOptions = {
    hour: 'numeric',
    minute: '2-digit',
};

type EventCalendarSource = {
    date: string | null;
    time: string | null;
    startsAt: string | null;
};

export function formatEventCalendarLine({
    date,
    time,
    startsAt,
}: EventCalendarSource): string | null {
    const instant = time && startsAt ? new Date(startsAt) : null;

    if (instant && !Number.isNaN(instant.getTime())) {
        const day = new Intl.DateTimeFormat('en-US', DAY_FORMAT).format(
            instant,
        );
        const clock = new Intl.DateTimeFormat('en-US', TIME_FORMAT).format(
            instant,
        );

        return `${day} · ${clock}`;
    }

    const day = parseDateOnly(date);

    return day
        ? new Intl.DateTimeFormat('en-US', DAY_FORMAT).format(day)
        : null;
}
