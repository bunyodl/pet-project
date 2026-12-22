import { useQueryClient } from '@tanstack/react-query';

import {
    eventQueryKeys,
    type GetEventDetailsResponse,
    groupFightCards,
} from '@/entities/event';

export function useSheetContext(fightId: number | null) {
    const queryClient = useQueryClient();

    if (fightId === null) return null;

    const cached = queryClient.getQueriesData<GetEventDetailsResponse>({
        queryKey: eventQueryKeys.details(),
    });
    for (const [, data] of cached) {
        const event = data?.event;
        const bouts = event
            ? groupFightCards({ fightCards: event.fightCards }).flatMap(
                  group => group.fights,
              )
            : [];
        const fight = [...bouts, ...(event?.cancelledFights ?? [])].find(
            ({ id }) => id === fightId,
        );
        if (event && fight) return { event, fight, bouts };
    }

    return null;
}
