import { apiClient } from '@/shared/api/api-client';
import type { APIErrorResponse, APIResponse } from '@/shared/types/api-response';

import type {
    GetOrganizationsRequest,
    GetOrganizationsResponse,
} from './contracts/get-organizations.contract';

const DEFAULT_LIMIT = 10;
const DEFAULT_OFFSET = 0;

export async function getOrganizations(
    params: GetOrganizationsRequest = {},
): Promise<APIResponse<GetOrganizationsResponse> | APIErrorResponse> {
    const requestParams: GetOrganizationsRequest = {
        limit: DEFAULT_LIMIT,
        offset: DEFAULT_OFFSET,
        ...params,
    };

    return apiClient<APIResponse<GetOrganizationsResponse>, GetOrganizationsRequest>(
        '/organizations',
        { method: 'GET', params: requestParams },
    );
}
