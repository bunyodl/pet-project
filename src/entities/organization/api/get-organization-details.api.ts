import { apiClient } from '@/shared/api/api-client';
import { encodePathSegment } from '@/shared/lib/urls/encode-path-segment';
import type { APIErrorResponse, APIResponse } from '@/shared/types/api-response';

import type {
    GetOrganizationDetailsRequest,
    GetOrganizationDetailsResponse,
} from './contracts/get-organization-details.contract';

export async function getOrganizationDetails({
    organizationSlug,
}: GetOrganizationDetailsRequest): Promise<
    APIResponse<GetOrganizationDetailsResponse> | APIErrorResponse
> {
    return apiClient<APIResponse<GetOrganizationDetailsResponse>>(
        `/organizations/${encodePathSegment(organizationSlug)}/details`,
        { method: 'GET' },
    );
}
