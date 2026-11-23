import apiClient from '@/shared/api/api-client';
import { encodePathSegment } from '@/shared/lib/urls/encode-path-segment';
import type {
    APIErrorResponse,
    APIResponse,
} from '@/shared/types/api-response';

import type { GetEventPredictionStatsResponse } from './contracts/get-event-prediction-stats.contract';

interface GetEventPredictionStatsParams {
    eventSlug: string;
    bypassEdgeCache?: boolean;
}

export async function getEventPredictionStats({
    eventSlug,
    bypassEdgeCache = false,
}: GetEventPredictionStatsParams): Promise<
    APIResponse<GetEventPredictionStatsResponse> | APIErrorResponse
> {
    // Cloudflare caches by query string: a unique `fresh` skips its copy.
    return await apiClient<APIResponse<GetEventPredictionStatsResponse>>(
        `/predictions/events/${encodePathSegment(eventSlug)}/stats`,
        {
            method: 'GET',
            params: bypassEdgeCache ? { fresh: Date.now() } : undefined,
        },
    );
}
