import type { EventStatus } from '@/shared/types/fight/event-status.type';

import type { OrganizationEventResponse } from '../../types/organization-event-responses.type';

export interface GetOrganizationEventsRequest {
    organizationSlug: string;
    status: EventStatus | EventStatus[];
    limit?: number;
    offset?: number;
}

export interface GetOrganizationEventsResponse {
    events: OrganizationEventResponse[];
    eventsCount: number;
}
