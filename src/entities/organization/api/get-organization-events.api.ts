import apiClient from '@/shared/api/api-client';
import type { APIResponse } from '@/shared/types/api-response';
import { encodePathSegment } from '@/shared/utils/encode-path-segment';

import type {
    GetOrganizationEventsRequest,
    GetOrganizationEventsResponse,
} from './contracts/get-organization-events.contract';

const DEFAULT_LIMIT = 10;
const DEFAULT_OFFSET = 0;

type OrganizationEventsQueryParams = Omit<
    GetOrganizationEventsRequest,
    'organizationSlug'
>;

export async function getOrganizationEvents({
    organizationSlug,
    ...params
}: GetOrganizationEventsRequest) {
    const queryParams: OrganizationEventsQueryParams = {
        limit: DEFAULT_LIMIT,
        offset: DEFAULT_OFFSET,
        ...params,
    };

    return apiClient<
        APIResponse<GetOrganizationEventsResponse>,
        OrganizationEventsQueryParams
    >(`/organizations/${encodePathSegment(organizationSlug)}/events`, {
        method: 'GET',
        params: queryParams,
    });
}
