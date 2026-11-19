import { authenticatedApiClient } from '@/entities/user';

import type { APIResponse } from '@/shared/types/api-response';
import { isErrorResponse } from '@/shared/utils/is-error-response';

import type {
    UpdatePredictionRequest,
    UpdatePredictionResponse,
} from './contracts/update-prediction.contract';

export async function updatePrediction(
    predictionId: number,
    body: UpdatePredictionRequest,
) {
    const response = await authenticatedApiClient<
        APIResponse<UpdatePredictionResponse>
    >(`/predictions/${String(predictionId)}`, {
        method: 'PUT',
        body: JSON.stringify(body),
    });

    if (isErrorResponse(response)) {
        throw new Error(response.message || 'Failed to update prediction');
    }

    return response.data;
}
