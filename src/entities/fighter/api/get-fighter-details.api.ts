import apiClient from '@/shared/api/api-client';
import type { APIResponse } from '@/shared/types/api-response';
import { encodePathSegment } from '@/shared/utils/encode-path-segment';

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
