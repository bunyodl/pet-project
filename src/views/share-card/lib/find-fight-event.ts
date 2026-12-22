import type { EventDetailsResponse } from '@/entities/event';

import { POSITION_LABELS } from '../config/share-card-copy';

type FightEvent = { eventName: string | null; position: string | null };

export function findFightEvent(
    events: ReadonlyArray<EventDetailsResponse | undefined>,
    fightId: number,
    fightType: string | null,
): FightEvent {
    for (const event of events) {
        const fight = event?.fightCards
            .flatMap(card => card.fights)
            .find(({ id }) => id === fightId);
        if (event && fight) {
            return {
                eventName: event.name,
                position:
                    POSITION_LABELS[fight.cardType ?? fightType ?? ''] ?? null,
            };
        }
    }
    return {
        eventName: null,
        position: POSITION_LABELS[fightType ?? ''] ?? null,
    };
}
