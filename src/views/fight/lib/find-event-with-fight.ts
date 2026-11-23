import type { EventDetailsResponse } from '@/entities/event';

type FindEventWithFightParams = {
    events: ReadonlyArray<EventDetailsResponse | undefined>;
    fightId: number;
};

export function findEventWithFight({
    events,
    fightId,
}: FindEventWithFightParams): EventDetailsResponse | undefined {
    return events.find(
        event =>
            event?.fightCards.some(card =>
                card.fights.some(({ id }) => id === fightId),
            ) || event?.cancelledFights.some(({ id }) => id === fightId),
    );
}
