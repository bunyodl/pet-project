import type {
    DateString,
    DateTimeString,
    URIString,
} from '@/shared/types/branded.type';
import type { EventStatus } from '@/shared/types/fight/event-status.type';

export interface EventMediaLinkResponse {
    id?: number;
    platform: string;
    linkURI: URIString;
    eventId?: number;
    createdAt?: DateTimeString;
    updatedAt?: DateTimeString | null;
}

export interface OrganizationEventResponse {
    id: number;
    slug: string;
    fullName: string;
    name: string;
    title?: string | null;
    date: DateString | null;
    time: string | null;
    timezone: string | null;
    startsAt: DateTimeString | null;
    location?: string | null;
    posterURI?: URIString | null;
    bannerURI?: URIString | null;
    ticketingURI?: URIString | null;
    status?: EventStatus | null;
    mediaLinks: EventMediaLinkResponse[];
}
