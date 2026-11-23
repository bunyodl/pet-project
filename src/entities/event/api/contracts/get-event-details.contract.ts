import type { EventDetailsResponse } from '../../types/event-details-response.type';

export interface GetEventDetailsRequest {
    eventSlug: string;
}

export interface GetEventDetailsResponse {
    event: EventDetailsResponse;
}
