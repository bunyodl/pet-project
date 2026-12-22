import type { EventCardType } from '@/shared/types/fight/event-card-type.type';
import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

export interface EventFightCardResponse {
    cardType: EventCardType;
    fights: FightDetailsResponse[];
}
