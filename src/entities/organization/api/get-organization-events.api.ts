import { apiClient } from '@/shared/api/api-client';
import { encodePathSegment } from '@/shared/lib/urls/encode-path-segment';
import type { APIErrorResponse, APIResponse } from '@/shared/types/api-response';

import type {
    GetOrganizationEventsRequest,
    GetOrganizationEventsResponse,
} from './contracts/get-organization-events.contract';

const DEFAULT_LIMIT = 10;
const DEFAULT_OFFSET = 0;

type OrganizationEventsQueryParams = Omit<GetOrganizationEventsRequest, 'organizationSlug'>;

export async function getOrganizationEvents({
    organizationSlug,
    ...params
}: GetOrganizationEventsRequest): Promise<
    APIResponse<GetOrganizationEventsResponse> | APIErrorResponse
> {
    const queryParams: OrganizationEventsQueryParams = {
        limit: DEFAULT_LIMIT,
        offset: DEFAULT_OFFSET,
        ...params,
    };

    return apiClient<APIResponse<GetOrganizationEventsResponse>, OrganizationEventsQueryParams>(
        `/organizations/${encodePathSegment(organizationSlug)}/events`,
        {
            method: 'GET',
            params: queryParams,
        },
    );
}
