import { useQueryClient } from '@tanstack/react-query';

import { eventQueryKeys, type GetEventDetailsResponse } from '@/entities/event';

import { findFightEvent } from '../../lib/find-fight-event';

export function useCachedFightEvent(fightId: number, fightType: string | null) {
    const queryClient = useQueryClient();
    const events = queryClient
        .getQueriesData<GetEventDetailsResponse>({
            queryKey: eventQueryKeys.details(),
        })
        .map(([, data]) => data?.event);

    return findFightEvent(events, fightId, fightType);
}
