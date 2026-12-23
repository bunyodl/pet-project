import { apiClient } from '@/shared/api/api-client';
import type { APIErrorResponse, APIResponse } from '@/shared/types/api-response';

import type { GetRegionsResponse } from './contracts/get-regions.contract';

export async function getRegions(): Promise<APIResponse<GetRegionsResponse> | APIErrorResponse> {
    const response = await apiClient<APIResponse<GetRegionsResponse>>('/regions', {
        method: 'GET',
    });
    return response;
}
