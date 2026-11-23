import { formatDateOnly } from '@/shared/lib/dates/format-date-only';

type KickoffSource = {
    date: string | null;
    time: string | null;
    startsAt: string | null;
};

const DAY_FORMAT: Intl.DateTimeFormatOptions = {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
};
const TIME_FORMAT: Intl.DateTimeFormatOptions = {
    hour: 'numeric',
    minute: '2-digit',
};

export function formatKickoff(event: KickoffSource): string | null {
    const instant = event.startsAt ? new Date(event.startsAt) : null;

    if (event.time && instant && !Number.isNaN(instant.getTime())) {
        const day = new Intl.DateTimeFormat('en-US', DAY_FORMAT).format(
            instant,
        );
        const time = new Intl.DateTimeFormat('en-US', TIME_FORMAT).format(
            instant,
        );

        return `${day} · ${time}`;
    }

    return formatDateOnly(event.date, { month: 'short', day: 'numeric' });
}
