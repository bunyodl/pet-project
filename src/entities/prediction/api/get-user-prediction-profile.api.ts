import { authenticatedApiClient } from '@/entities/user';

import type { APIResponse } from '@/shared/types/api-response';
import { isErrorResponse } from '@/shared/utils/is-error-response';

import type { GetUserPredictionProfileResponse } from './contracts/get-user-prediction-profile.contract';

export async function getUserPredictionProfile() {
    const response = await authenticatedApiClient<
        APIResponse<GetUserPredictionProfileResponse>
    >('/predictions/me/profile', { method: 'GET' });

    if (isErrorResponse(response)) {
        throw new Error(
            response.message || 'Failed to load prediction profile',
        );
    }

    return response.data;
}
