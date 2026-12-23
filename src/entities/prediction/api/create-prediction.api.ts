import { authenticatedApiClient } from '@/shared/api/authenticated-api-client';
import { unwrap } from '@/shared/api/unwrap';
import type { APIResponse } from '@/shared/types/api-response';

import type {
    CreatePredictionRequest,
    CreatePredictionResponse,
} from './contracts/create-prediction.contract';

export async function createPrediction(
    body: CreatePredictionRequest,
): Promise<CreatePredictionResponse> {
    const response = await authenticatedApiClient<APIResponse<CreatePredictionResponse>>(
        '/predictions',
        { method: 'POST', body: JSON.stringify(body) },
    );

    return unwrap(response, "We couldn't save your pick. Try again.");
}
