import { useQuery } from '@tanstack/react-query';

import { isErrorResponse } from '@/shared/utils/is-error-response';

import type { GetEventFightResponse } from '../../api/contracts/get-event-fight.contract';
import { getEventFight } from '../../api/get-event-fight.api';
import { eventQueryKeys } from '../query-keys';

export function useGetEventFight(fightId: number) {
    return useQuery<GetEventFightResponse>({
        queryKey: eventQueryKeys.fight(fightId),
        queryFn: async () => {
            const response = await getEventFight(fightId);

            if (isErrorResponse(response)) {
                throw new Error(
                    response.message || 'Failed to fetch event fight',
                );
            }

            return response.data;
        },
        staleTime: 1000 * 60 * 5,
        enabled: Boolean(fightId),
    });
}
