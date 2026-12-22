import type { EventStatus } from '@/shared/types/fight/event-status.type';

import type { EventSummaryResponse } from '../../types/event-summary-response.type';

export interface GetEventsRequest {
    fullName?: string | null;
    name?: string | null;
    title?: string | null;
    regionId?: number | null;
    organizationId?: number | null;
    featured?: boolean;
    status?: EventStatus;
    organization?: string | null;
    missingResults?: boolean;
    tapologyId?: string | null;
    dateAsc?: boolean;
    limit?: number;
    offset?: number;
}

export interface GetEventsResponse {
    events: EventSummaryResponse[];
    eventCount: number;
}
