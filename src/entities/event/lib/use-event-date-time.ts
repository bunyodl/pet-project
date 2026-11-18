import { useMemo } from 'react';

import {
    type EventDateTime,
    getEventDateTime,
    withLocalTimeSuffix,
} from './format-event-date-time';

interface EventDateTimeSource {
    date: string | null;
    time: string | null;
    startsAt: string | null;
}

/** Event date/time in the device time zone. */
export function useLocalEventDateTime(
    event: EventDateTimeSource,
): EventDateTime {
    const { date, time, startsAt } = event;

    return useMemo(
        () => getEventDateTime({ date, time, startsAt }),
        [date, time, startsAt],
    );
}

/** String variant of `useLocalEventDateTime`, with the " (your time)" suffix when localized. */
export function useEventDateTime(event: EventDateTimeSource): string | null {
    return withLocalTimeSuffix(useLocalEventDateTime(event));
}
