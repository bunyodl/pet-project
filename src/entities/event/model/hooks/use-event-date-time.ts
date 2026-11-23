import { useMemo } from 'react';

import {
    type EventDateTime,
    getEventDateTime,
    withLocalTimeSuffix,
} from '../../lib/format-event-date-time';

interface EventDateTimeSource {
    date: string | null;
    time: string | null;
    startsAt: string | null;
}

export function useLocalEventDateTime(
    event: EventDateTimeSource,
): EventDateTime {
    const { date, time, startsAt } = event;

    return useMemo(
        () => getEventDateTime({ date, time, startsAt }),
        [date, time, startsAt],
    );
}

export function useEventDateTime(event: EventDateTimeSource): string | null {
    return withLocalTimeSuffix(useLocalEventDateTime(event));
}
