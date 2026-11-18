import { authenticatedApiClient } from '@/entities/user';

import type { APIResponse } from '@/shared/types/api-response';
import { isErrorResponse } from '@/shared/utils/is-error-response';

import type {
    GetUserPicksQuery,
    GetUserPicksResponse,
} from './contracts/get-user-picks.contract';

export async function getUserPicks(query: GetUserPicksQuery) {
    const response = await authenticatedApiClient<
        APIResponse<GetUserPicksResponse>,
        GetUserPicksQuery
    >('/predictions/me/picks', { method: 'GET', params: query });

    if (isErrorResponse(response)) {
        throw new Error(response.message || 'Failed to load user picks');
    }

    return response.data;
}
