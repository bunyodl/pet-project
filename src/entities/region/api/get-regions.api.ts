import apiClient from '@/shared/api/api-client';
import type { APIResponse } from '@/shared/types/api-response';

import type { GetRegionsResponse } from './contracts/get-regions.contract';

export async function getRegions() {
    const response = await apiClient<APIResponse<GetRegionsResponse>>(
        '/regions',
        { method: 'GET' },
    );
    return response;
}
