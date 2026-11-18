import { authenticatedApiClient } from '@/entities/user';

import type { APIResponse } from '@/shared/types/api-response';
import { isErrorResponse } from '@/shared/utils/is-error-response';

import type {
    CreatePredictionRequest,
    CreatePredictionResponse,
} from './contracts/create-prediction.contract';

export async function createPrediction(body: CreatePredictionRequest) {
    const response = await authenticatedApiClient<
        APIResponse<CreatePredictionResponse>
    >('/predictions', { method: 'POST', body: JSON.stringify(body) });

    if (isErrorResponse(response)) {
        throw new Error(response.message || 'Failed to create prediction');
    }

    return response.data;
}
