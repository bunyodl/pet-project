import { authenticatedApiClient } from '@/shared/api/authenticated-api-client';
import { unwrap } from '@/shared/api/unwrap';
import type { APIResponse } from '@/shared/types/api-response';

import type { GetUserPredictionProfileResponse } from './contracts/get-user-prediction-profile.contract';

export async function getUserPredictionProfile(): Promise<GetUserPredictionProfileResponse> {
    const response = await authenticatedApiClient<APIResponse<GetUserPredictionProfileResponse>>(
        '/predictions/me/profile',
        { method: 'GET' },
    );

    return unwrap(response, "We couldn't load your prediction profile. Try again.");
}
