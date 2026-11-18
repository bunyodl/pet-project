import type { FightDetailsResponse } from '@/entities/fighter';

import type { EventCardType } from './event-card-type.type';

/**
 * Event fight card response from the API.
 * Matches EventFightCardDTO from the OpenAPI spec.
 */
export interface EventFightCardResponse {
    cardType: EventCardType;
    fights: FightDetailsResponse[];
}
