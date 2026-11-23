import apiClient from '@/shared/api/api-client';
import { encodePathSegment } from '@/shared/lib/urls/encode-path-segment';
import type { APIResponse } from '@/shared/types/api-response';

import type {
    GetFighterDetailsRequest,
    GetFighterDetailsResponse,
} from './contracts/get-fighter-details.contract';

export async function getFighterDetails({
    fighterSlug,
}: GetFighterDetailsRequest) {
    return apiClient<APIResponse<GetFighterDetailsResponse>>(
        `/fighters/${encodePathSegment(fighterSlug)}/details`,
        { method: 'GET' },
    );
}
