import apiClient from '@/shared/api/api-client';
import type { APIResponse } from '@/shared/types/api-response';
import { encodePathSegment } from '@/shared/utils/encode-path-segment';

import type {
    GetOrganizationDetailsRequest,
    GetOrganizationDetailsResponse,
} from './contracts/get-organization-details.contract';

export async function getOrganizationDetails({
    organizationSlug,
}: GetOrganizationDetailsRequest) {
    return apiClient<APIResponse<GetOrganizationDetailsResponse>>(
        `/organizations/${encodePathSegment(organizationSlug)}/details`,
        { method: 'GET' },
    );
}
