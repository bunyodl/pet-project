import apiClient from '@/shared/api/api-client';
import type {
    APIErrorResponse,
    APIResponse,
} from '@/shared/types/api-response';

import type { GetFightPredictionStatsResponse } from './contracts/get-fight-prediction-stats.contract';

export async function getFightPredictionStats(
    fightId: number,
): Promise<APIResponse<GetFightPredictionStatsResponse> | APIErrorResponse> {
    return await apiClient<APIResponse<GetFightPredictionStatsResponse>>(
        `/predictions/fights/${String(fightId)}/stats`,
        { method: 'GET' },
    );
}
