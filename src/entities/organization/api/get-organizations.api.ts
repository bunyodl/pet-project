import apiClient from '@/shared/api/api-client';
import type { APIResponse } from '@/shared/types/api-response';

import type {
    GetOrganizationsRequest,
    GetOrganizationsResponse,
} from './contracts/get-organizations.contract';

/** Default pagination limit for organizations API */
const DEFAULT_LIMIT = 10;
/** Default pagination offset for organizations API */
const DEFAULT_OFFSET = 0;

export async function getOrganizations(params: GetOrganizationsRequest = {}) {
    // API requires limit and offset parameters
    const requestParams: GetOrganizationsRequest = {
        limit: DEFAULT_LIMIT,
        offset: DEFAULT_OFFSET,
        ...params,
    };

    return apiClient<
        APIResponse<GetOrganizationsResponse>,
        GetOrganizationsRequest
    >('/organizations', { method: 'GET', params: requestParams });
}
