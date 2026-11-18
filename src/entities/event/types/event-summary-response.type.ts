import type {
    DateString,
    DateTimeString,
    URIString,
} from '@/shared/types/branded.type';

import type { EventMediaLinkResponse } from './event-media-link-response.type';
import type { EventResultsStatus } from './event-results-status.type';
import type { EventStatus } from './event-status.type';

export interface EventSummaryResponse {
    id: number;
    slug: string;
    fullName: string;
    name: string;
    title: string | null;
    date: DateString | null;
    time: DateTimeString | null;
    /** IANA timezone the date/time above are expressed in. Null when never recorded. */
    timezone: string | null;
    /** Absolute start instant in UTC. Derive the prediction lock from this. */
    startsAt: DateTimeString | null;
    location: string | null;
    venue: string | null;
    bannerURI: URIString | null;
    posterURI: URIString | null;
    ticketingURI: URIString | null;
    featured: boolean;
    tapologyId: string | null;
    status: EventStatus;
    organizationId: number;
    organizationLogoURI: URIString | null;
    organizationName: string;
    organizationAlias: string;
    organizationSlug: string;
    mediaLinks: EventMediaLinkResponse[];
    predictionsEnabled: boolean;
    resultsStatus: EventResultsStatus;
    updatedAt: DateTimeString | null;
}
