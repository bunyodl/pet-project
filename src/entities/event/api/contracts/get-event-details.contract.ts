import type { EventDetailsResponse } from '../../types/event-details-response.type';

export interface GetEventDetailsRequest {
    eventSlug: string;
}

/**
 * Response from the event details API.
 * Matches QueryEventDetailsResponseDTO from the OpenAPI spec.
 */
export interface GetEventDetailsResponse {
    event: EventDetailsResponse;
}
