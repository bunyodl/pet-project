import apiClient from '@/shared/api/api-client';
import type { APIResponse } from '@/shared/types/api-response';

import type {
    GetEventsRequest,
    GetEventsResponse,
} from './contracts/get-events.contract';

/** Default pagination limit for events API */
const DEFAULT_LIMIT = 10;
/** Default pagination offset for events API */
const DEFAULT_OFFSET = 0;

export async function getEvents(params: GetEventsRequest = {}) {
    // API requires limit and offset parameters
    const requestParams: GetEventsRequest = {
        limit: DEFAULT_LIMIT,
        offset: DEFAULT_OFFSET,
        ...params,
    };

    return await apiClient<APIResponse<GetEventsResponse>, GetEventsRequest>(
        '/events',
        {
            method: 'GET',
            params: requestParams,
        },
    );
}
