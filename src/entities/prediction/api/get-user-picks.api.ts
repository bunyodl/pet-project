import { authenticatedApiClient } from '@/shared/api/authenticated-api-client';
import { unwrap } from '@/shared/api/unwrap';
import type { APIResponse } from '@/shared/types/api-response';

import type { GetUserPicksQuery, GetUserPicksResponse } from './contracts/get-user-picks.contract';

export async function getUserPicks(query: GetUserPicksQuery): Promise<GetUserPicksResponse> {
    const response = await authenticatedApiClient<
        APIResponse<GetUserPicksResponse>,
        GetUserPicksQuery
    >('/predictions/me/picks', { method: 'GET', params: query });

    return unwrap(response, "We couldn't load your picks. Try again.");
}
