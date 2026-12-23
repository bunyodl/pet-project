import { apiClient } from '@/shared/api/api-client';
import type { APIErrorResponse, APIResponse } from '@/shared/types/api-response';

import type { GetEventsRequest, GetEventsResponse } from './contracts/get-events.contract';

const DEFAULT_LIMIT = 10;
const DEFAULT_OFFSET = 0;

export async function getEvents(
    params: GetEventsRequest = {},
): Promise<APIResponse<GetEventsResponse> | APIErrorResponse> {
    const requestParams: GetEventsRequest = {
        limit: DEFAULT_LIMIT,
        offset: DEFAULT_OFFSET,
        ...params,
    };

    return await apiClient<APIResponse<GetEventsResponse>, GetEventsRequest>('/events', {
        method: 'GET',
        params: requestParams,
    });
}
