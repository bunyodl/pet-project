import apiClient from '@/shared/api/api-client';
import type { APIResponse } from '@/shared/types/api-response';
import { encodePathSegment } from '@/shared/utils/encode-path-segment';

import type { GetEventDetailsResponse } from './contracts/get-event-details.contract';

/**
 * Fetches detailed information for a specific event.
 *
 * Calls `GET /events/{eventSlug}/details`
 */
export async function fetchEventDetails(eventSlug: string) {
    return await apiClient<APIResponse<GetEventDetailsResponse>>(
        `/events/${encodePathSegment(eventSlug)}/details`,
        { method: 'GET' },
    );
}
