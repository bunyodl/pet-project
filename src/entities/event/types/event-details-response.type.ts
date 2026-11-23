import type { FightDetailsResponse } from '@/entities/fighter';

import type {
    DateString,
    DateTimeString,
    URIString,
} from '@/shared/types/branded.type';

import type { EventDetailsOrganizationResponse } from './event-details-organization-response.type';
import type { EventFightCardResponse } from './event-fight-card-response.type';
import type { EventMediaLinkDetailsResponse } from './event-media-link-details-response.type';
import type { EventStatus } from './event-status.type';

export interface EventDetailsResponse {
    id: number;
    slug: string;
    fullName: string;
    name: string;
    title: string | null;
    date: DateString | null;
    time: DateTimeString | null;
    /** IANA timezone the date/time above are expressed in. Null when never recorded. */
    timezone: string | null;
    startsAt: DateTimeString | null;
    location: string | null;
    venue: string | null;
    bannerURI: URIString | null;
    posterURI: URIString | null;
    ticketingURI: URIString | null;
    featured: boolean;
    predictionsEnabled: boolean;
    tapologyId: string | null;
    status: EventStatus | null;
    fightCards: EventFightCardResponse[];
    cancelledFights: FightDetailsResponse[];
    mediaLinks: EventMediaLinkDetailsResponse[];
    organization: EventDetailsOrganizationResponse;
}
