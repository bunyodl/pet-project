import { apiClient } from '@/shared/api/api-client';
import type { APIErrorResponse, APIResponse } from '@/shared/types/api-response';

import type { GetEventFightResponse } from './contracts/get-event-fight.contract';

export async function getEventFight(
    fightId: number,
): Promise<APIResponse<GetEventFightResponse> | APIErrorResponse> {
    return await apiClient<APIResponse<GetEventFightResponse>>(`/fights/${String(fightId)}`, {
        method: 'GET',
    });
}
