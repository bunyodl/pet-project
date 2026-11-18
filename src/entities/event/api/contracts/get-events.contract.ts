import type { EventStatus } from '../../types/event-status.type';
import type { EventSummaryResponse } from '../../types/event-summary-response.type';

export interface GetEventsRequest {
    fullName?: string | null;
    name?: string | null;
    title?: string | null;
    regionId?: number | null;
    organizationId?: number | null;
    featured?: boolean;
    status?: EventStatus;
    /** Case-insensitive match against organization full name or alias */
    organization?: string | null;
    missingResults?: boolean;
    tapologyId?: string | null;
    dateAsc?: boolean;
    limit?: number;
    offset?: number;
}

/**
 * Response from `GET /events`.
 *
 * Contains the current page of event summaries plus the total number of events
 * matching the request filters.
 */
export interface GetEventsResponse {
    /** Event summaries returned for the requested page. */
    events: EventSummaryResponse[];
    /** Total number of events matching the request filters. */
    eventCount: number;
}
