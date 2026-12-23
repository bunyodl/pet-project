import { useQuery } from '@tanstack/react-query';

import { unwrap } from '@/shared/api/unwrap';

import type { GetEventFightResponse } from '../../api/contracts/get-event-fight.contract';
import { getEventFight } from '../../api/get-event-fight.api';
import { eventQueryKeys } from '../query-keys';

export function useGetEventFight(fightId: number) {
    return useQuery<GetEventFightResponse>({
        queryKey: eventQueryKeys.fight(fightId),
        queryFn: async () => {
            const response = await getEventFight(fightId);

            return unwrap(response, "We couldn't load this fight. Try again.");
        },
        staleTime: 1000 * 60 * 5,
        enabled: Boolean(fightId),
    });
}
