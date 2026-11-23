import { formatDateOnly } from '@/shared/utils/date-only/format-date-only';

interface EventDateTimeSource {
    date: string | null;
    /** Event start time as recorded by the API; null when the start time is TBA. */
    time: string | null;
    /** Absolute start instant in UTC. When `time` is null it only marks the event day. */
    startsAt: string | null;
}

export interface EventDateTime {
    text: string | null;
    /** True when `text` is the start time localized to the viewer's timezone. */
    isLocalTime: boolean;
}

/**
 * Structured event start for display. `text` is the viewer-local start,
 * e.g. "August 15, 2026 at 5:00 PM", with `isLocalTime` true. Falls back to the
 * date-only calendar rendering ("August 15, 2026", `isLocalTime` false) when
 * the start time is TBA.
 *
 * `timeZone` overrides the runtime timezone (used in tests).
 */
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

/** Appends the " (your time)" suffix to a localized start; other values pass through. */
export function withLocalTimeSuffix({
    text,
    isLocalTime,
}: EventDateTime): string | null {
    return text && isLocalTime ? `${text} (your time)` : text;
}

/**
 * Formats an event's start as a single string, e.g.
 * "August 15, 2026 at 5:00 PM (your time)". See `getEventDateTime`.
 */
export function formatEventDateTime(
    event: EventDateTimeSource,
    timeZone?: string,
): string | null {
    return withLocalTimeSuffix(getEventDateTime(event, timeZone));
}
