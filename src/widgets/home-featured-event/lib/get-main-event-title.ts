import type { EventDetailsResponse } from '@/entities/event';
import { groupFightCards } from '@/entities/event';

function lastName(fullName: string): string {
    return fullName.trim().split(/\s+/).at(-1) ?? fullName;
}

export function getMainEventTitle(
    fightCards: EventDetailsResponse['fightCards'],
): string | null {
    const mainEvent = groupFightCards({ fightCards })[0]?.fights[0];
    if (!mainEvent) {
        return null;
    }
    const { fighter1Card, fighter2Card } = mainEvent;
    return `${lastName(fighter1Card.fullName)} vs. ${lastName(fighter2Card.fullName)}`;
}

export function countBouts(
    fightCards: EventDetailsResponse['fightCards'],
): number {
    return fightCards.reduce((total, card) => total + card.fights.length, 0);
}
