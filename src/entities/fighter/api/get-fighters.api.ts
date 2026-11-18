import apiClient from '@/shared/api/api-client';
import type { APIResponse } from '@/shared/types/api-response';

import type {
    GetFightersRequest,
    GetFightersResponse,
} from './contracts/get-fighters.contract';

const DEFAULT_LIMIT = 10;
const DEFAULT_OFFSET = 0;

export async function getFighters(params: GetFightersRequest = {}) {
    // The API answers 422 without limit and offset.
    const requestParams: GetFightersRequest = {
        limit: DEFAULT_LIMIT,
        offset: DEFAULT_OFFSET,
        ...params,
    };

    return apiClient<APIResponse<GetFightersResponse>, GetFightersRequest>(
        '/fighters',
        { method: 'GET', params: requestParams },
    );
}
