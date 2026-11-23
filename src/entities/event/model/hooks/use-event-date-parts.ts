import { useMemo } from 'react';

import {
    type EventDateParts,
    type EventDateTimeSource,
    getEventDateParts,
} from '../../lib/get-event-date-parts';

export function useEventDateParts(
    event: EventDateTimeSource,
): EventDateParts | null {
    const { date, time, startsAt } = event;

    return useMemo(
        () => getEventDateParts({ date, time, startsAt }),
        [date, time, startsAt],
    );
}
