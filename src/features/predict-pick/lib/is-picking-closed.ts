import type { EventDetailsResponse } from '@/entities/event';
import { isPredictionsLocked } from '@/entities/prediction';

import { getEventFightOutcome } from '@/shared/lib/fight/get-event-fight-outcome';
import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

interface IsPickingClosedParams {
    event: EventDetailsResponse;
    fight: FightDetailsResponse;
    now: number;
}

export function isPickingClosed({ event, fight, now }: IsPickingClosedParams): boolean {
    return (
        !event.predictionsEnabled ||
        event.status === 'cancelled' ||
        event.status === 'finished' ||
        event.cancelledFights.some(({ id }) => id === fight.id) ||
        getEventFightOutcome(fight).resultOutcome !== 'pending' ||
        isPredictionsLocked({
            startsAt: event.startsAt,
            eventTime: event.time,
            eventDate: event.date,
            now: new Date(now),
        })
    );
}
