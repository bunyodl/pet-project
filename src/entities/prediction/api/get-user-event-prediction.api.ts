import { authenticatedApiClient } from '@/entities/user';

import type { APIResponse } from '@/shared/types/api-response';
import { encodePathSegment } from '@/shared/utils/encode-path-segment';
import { isErrorResponse } from '@/shared/utils/is-error-response';

import type { GetUserEventPredictionResponse } from './contracts/get-user-event-prediction.contract';

export async function getUserEventPrediction(eventSlug: string) {
    const response = await authenticatedApiClient<
        APIResponse<GetUserEventPredictionResponse>
    >(`/predictions/event/${encodePathSegment(eventSlug)}/me`, {
        method: 'GET',
    });

    if (isErrorResponse(response)) {
        throw new Error(
            response.message || 'Failed to fetch user event predictions',
        );
    }

    return response.data;
}
