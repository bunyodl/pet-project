import { useMemo } from 'react';

import {
    type EventDateParts,
    type EventDateTimeSource,
    getEventDateParts,
} from './get-event-date-parts';

/** Date parts for the event date badge, in the device time zone. */
export function useEventDateParts(
    event: EventDateTimeSource,
): EventDateParts | null {
    const { date, time, startsAt } = event;

    return useMemo(
        () => getEventDateParts({ date, time, startsAt }),
        [date, time, startsAt],
    );
}
