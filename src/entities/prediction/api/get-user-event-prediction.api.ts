import { authenticatedApiClient } from '@/shared/api/authenticated-api-client';
import { unwrap } from '@/shared/api/unwrap';
import { encodePathSegment } from '@/shared/lib/urls/encode-path-segment';
import type { APIResponse } from '@/shared/types/api-response';

import type { GetUserEventPredictionResponse } from './contracts/get-user-event-prediction.contract';

export async function getUserEventPrediction(
    eventSlug: string,
): Promise<GetUserEventPredictionResponse> {
    const response = await authenticatedApiClient<APIResponse<GetUserEventPredictionResponse>>(
        `/predictions/event/${encodePathSegment(eventSlug)}/me`,
        {
            method: 'GET',
        },
    );

    return unwrap(response, "We couldn't load your picks for this event. Try again.");
}
