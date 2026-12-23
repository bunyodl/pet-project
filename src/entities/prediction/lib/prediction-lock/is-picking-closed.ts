import { getEventFightOutcome } from '@/shared/lib/fight/get-event-fight-outcome';
import type { EventStatus } from '@/shared/types/fight/event-status.type';
import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

import { isPredictionsLocked } from './is-predictions-locked';

interface PickingEvent {
    predictionsEnabled: boolean;
    status: EventStatus | null;
    startsAt: string | null;
    time: string | null;
    date: string | null;
    cancelledFights: readonly Pick<FightDetailsResponse, 'id'>[];
}

interface IsPickingClosedParams {
    event: PickingEvent;
    fight: FightDetailsResponse;
    now: number;
}

export function isPickingClosed({ event, fight, now }: IsPickingClosedParams): boolean {
    return (
        !event.predictionsEnabled ||
        event.status === 'cancelled' ||
        event.status === 'finished' ||
        fight.status !== 'scheduled' ||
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
