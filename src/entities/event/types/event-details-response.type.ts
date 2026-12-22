import type { EventStatus } from '@/shared/types/fight/event-status.type';
import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

import type { EventBaseResponse } from './event-base-response.type';
import type { EventDetailsOrganizationResponse } from './event-details-organization-response.type';
import type { EventFightCardResponse } from './event-fight-card-response.type';
import type { EventMediaLinkDetailsResponse } from './event-media-link-details-response.type';

export interface EventDetailsResponse extends EventBaseResponse {
    status: EventStatus | null;
    fightCards: EventFightCardResponse[];
    cancelledFights: FightDetailsResponse[];
    mediaLinks: EventMediaLinkDetailsResponse[];
    organization: EventDetailsOrganizationResponse;
}
