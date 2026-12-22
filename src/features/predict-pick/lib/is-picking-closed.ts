import {
    type EventDetailsResponse,
    getEventFightOutcome,
} from '@/entities/event';
import type { FightDetailsResponse } from '@/entities/fighter';
import { isPredictionsLocked } from '@/entities/prediction';

type IsPickingClosedParams = {
    event: EventDetailsResponse;
    fight: FightDetailsResponse;
    now: number;
};

export function isPickingClosed({
    event,
    fight,
    now,
}: IsPickingClosedParams): boolean {
    return (
        !event.predictionsEnabled ||
        event.status === 'cancelled' ||
        event.status === 'finished' ||
        event.cancelledFights.some(({ id }) => id === fight.id) ||
        getEventFightOutcome(fight).resultOutcome !== 'pending' ||
        isPredictionsLocked({
            startsAt: event.startsAt,
            eventTime: event.time,
            now: new Date(now),
        })
    );
}
