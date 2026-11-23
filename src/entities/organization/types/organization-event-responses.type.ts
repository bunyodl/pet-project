import type { EventStatus } from '@/entities/event';

import type {
    DateString,
    DateTimeString,
    URIString,
} from '@/shared/types/branded.type';

export interface EventMediaLinkResponse {
    // spec gap: the API sends only linkURI and platform here (see reference/api/DIFF.md)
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
    // spec gap: wall-clock `HH:MM:SS`, not date-time (see reference/api/DIFF.md);
    // only tested for presence.
    time: string | null;
    /** IANA timezone the date/time above are expressed in. Null when never recorded. */
    timezone: string | null;
    /** Absolute start instant in UTC. When `time` is null it only marks the event day. */
    startsAt: DateTimeString | null;
    location?: string | null;
    posterURI?: URIString | null;
    bannerURI?: URIString | null;
    ticketingURI?: URIString | null;
    status?: EventStatus | null;
    mediaLinks: EventMediaLinkResponse[];
}
