import { authenticatedApiClient } from '@/entities/user';

import { unwrap } from '@/shared/api/unwrap';
import type { APIResponse } from '@/shared/types/api-response';
import { encodePathSegment } from '@/shared/utils/encode-path-segment';

import type { GetUserEventPredictionResponse } from './contracts/get-user-event-prediction.contract';

export async function getUserEventPrediction(eventSlug: string) {
    const response = await authenticatedApiClient<
        APIResponse<GetUserEventPredictionResponse>
    >(`/predictions/event/${encodePathSegment(eventSlug)}/me`, {
        method: 'GET',
    });

    return unwrap(response, 'Failed to fetch user event predictions');
}
