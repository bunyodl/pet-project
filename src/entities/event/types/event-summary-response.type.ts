import type { DateTimeString, URIString } from '@/shared/types/branded.type';
import type { EventStatus } from '@/shared/types/fight/event-status.type';

import type { EventBaseResponse } from './event-base-response.type';
import type { EventMediaLinkResponse } from './event-media-link-response.type';
import type { EventResultsStatus } from './event-results-status.type';

export interface EventSummaryResponse extends EventBaseResponse {
    status: EventStatus;
    organizationId: number;
    organizationLogoURI: URIString | null;
    organizationName: string;
    organizationAlias: string;
    organizationSlug: string;
    mediaLinks: EventMediaLinkResponse[];
    resultsStatus: EventResultsStatus;
    updatedAt: DateTimeString | null;
}
