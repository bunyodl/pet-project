import { apiClient } from '@/shared/api/api-client';
import { encodePathSegment } from '@/shared/lib/urls/encode-path-segment';
import type { APIErrorResponse, APIResponse } from '@/shared/types/api-response';

import type { GetEventDetailsResponse } from './contracts/get-event-details.contract';

export async function fetchEventDetails(
    eventSlug: string,
): Promise<APIResponse<GetEventDetailsResponse> | APIErrorResponse> {
    return await apiClient<APIResponse<GetEventDetailsResponse>>(
        `/events/${encodePathSegment(eventSlug)}/details`,
        { method: 'GET' },
    );
}
