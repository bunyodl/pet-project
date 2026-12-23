interface WhenSource {
    date: string | null;
    time: string | null;
    timezone: string | null;
    startsAt: string | null;
    venue: string | null;
    location: string | null;
}

interface EventWhen {
    whenLine: string;
    timeText: string | null;
}

const JOINER = ' · ';

function phoneTimeZone(): string {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
}

function formatDay(instant: Date, timeZone: string | undefined): string {
    return new Intl.DateTimeFormat('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        timeZone,
    }).format(instant);
}

function formatTime(instant: Date, timeZone: string | undefined): string {
    const differs = timeZone !== undefined && timeZone !== phoneTimeZone();
    return new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        timeZone,
        timeZoneName: differs ? 'short' : undefined,
    }).format(instant);
}

function formatPlace(venue: string | null, location: string | null) {
    const city = location?.split(',')[0]?.trim();
    return [venue, city].filter(Boolean).join(', ');
}

export function formatEventWhen(event: WhenSource): EventWhen {
    const place = formatPlace(event.venue, event.location);
    const instant = event.startsAt ? new Date(event.startsAt) : null;

    if (event.time && instant && !Number.isNaN(instant.getTime())) {
        const timeZone = event.timezone ?? undefined;
        const timeText = formatTime(instant, timeZone);
        const parts = [formatDay(instant, timeZone), timeText, place];
        return {
            whenLine: parts.filter(Boolean).join(JOINER),
            timeText,
        };
    }

    const day = event.date ? new Date(`${event.date}T00:00:00Z`) : null;
    const dayText = day && !Number.isNaN(day.getTime()) ? formatDay(day, 'UTC') : '';
    return {
        whenLine: [dayText, place].filter(Boolean).join(JOINER),
        timeText: null,
    };
}
