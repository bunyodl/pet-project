import apiClient from '@/shared/api/api-client';
import type { APIResponse } from '@/shared/types/api-response';

import type { GetEventFightResponse } from './contracts/get-event-fight.contract';

/**
 * Fetches detailed fight information, including both fighters and fight metadata.
 *
 * Calls `GET /fights/{fightId}`
 *
 * @param fightId - Unique fight identifier from the event fight card.
 * @returns Promise resolving to the fight details API response.
 *
 * @example
 * ```ts
 * const response = await getEventFight(123)
 * const fight = response.data.fight
 * ```
 */
export async function getEventFight(fightId: number) {
    return await apiClient<APIResponse<GetEventFightResponse>>(
        `/fights/${String(fightId)}`,
        {
            method: 'GET',
        },
    );
}
