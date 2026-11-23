import type { FightDetailsResponse } from '@/entities/fighter';

import type { EventCardType } from './event-card-type.type';

export interface EventFightCardResponse {
    cardType: EventCardType;
    fights: FightDetailsResponse[];
}
