import { formatDateOnly } from '@/shared/utils/date-only/format-date-only';

interface EventDateTimeSource {
    date: string | null;
    time: string | null;
    startsAt: string | null;
}

export interface EventDateTime {
    text: string | null;
    isLocalTime: boolean;
}

export function getEventDateTime(
    event: EventDateTimeSource,
    timeZone?: string,
): EventDateTime {
    if (event.time && event.startsAt) {
        const instant = new Date(event.startsAt);

        if (!Number.isNaN(instant.getTime())) {
            const text = new Intl.DateTimeFormat('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: 'numeric',
                minute: '2-digit',
                timeZone,
            }).format(instant);

            return { text, isLocalTime: true };
        }
    }

    return { text: formatDateOnly(event.date), isLocalTime: false };
}

export function withLocalTimeSuffix({
    text,
    isLocalTime,
}: EventDateTime): string | null {
    return text && isLocalTime ? `${text} (your time)` : text;
}

export function formatEventDateTime(
    event: EventDateTimeSource,
    timeZone?: string,
): string | null {
    return withLocalTimeSuffix(getEventDateTime(event, timeZone));
}
