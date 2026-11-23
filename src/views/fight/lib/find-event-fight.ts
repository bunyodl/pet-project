import type { EventDetailsResponse } from '@/entities/event';

export function findEventFight(
    event: EventDetailsResponse | undefined,
    fightId: number,
) {
    return event?.fightCards
        .flatMap(card => card.fights)
        .find(({ id }) => id === fightId);
}
