import { authenticatedApiClient } from '@/shared/api/authenticated-api-client';
import { unwrap } from '@/shared/api/unwrap';
import type { APIResponse } from '@/shared/types/api-response';

import type {
    UpdatePredictionRequest,
    UpdatePredictionResponse,
} from './contracts/update-prediction.contract';

export async function updatePrediction(
    predictionId: number,
    body: UpdatePredictionRequest,
): Promise<UpdatePredictionResponse> {
    const response = await authenticatedApiClient<APIResponse<UpdatePredictionResponse>>(
        `/predictions/${String(predictionId)}`,
        {
            method: 'PUT',
            body: JSON.stringify(body),
        },
    );

    return unwrap(response, "We couldn't update your pick. Try again.");
}
