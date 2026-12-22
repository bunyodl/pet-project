import type { EventFightCardResponse } from '@/entities/event';
import { groupFightCards } from '@/entities/event';

import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

export type ResultSection = {
    cardType: string;
    fights: FightDetailsResponse[];
};

export function getFinishedSections(
    fightCards: EventFightCardResponse[],
): ResultSection[] {
    return groupFightCards({ fightCards })
        .map(group => ({
            cardType: group.cardType,
            fights: group.fights.filter(fight => fight.status === 'finished'),
        }))
        .filter(section => section.fights.length > 0);
}
