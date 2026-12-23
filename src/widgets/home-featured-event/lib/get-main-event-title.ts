import type { EventDetailsResponse } from '@/entities/event';
import { groupFightCards } from '@/entities/event';

import { getLastName } from '@/shared/lib/strings/get-last-name';

export function getMainEventTitle(fightCards: EventDetailsResponse['fightCards']): string | null {
    const mainEvent = groupFightCards({ fightCards })[0]?.fights[0];
    if (!mainEvent) {
        return null;
    }
    const { fighter1Card, fighter2Card } = mainEvent;
    return `${getLastName(fighter1Card.fullName)} vs. ${getLastName(fighter2Card.fullName)}`;
}

export function countBouts(fightCards: EventDetailsResponse['fightCards']): number {
    return fightCards.reduce((total, card) => total + card.fights.length, 0);
}
