import { useQueryClient } from '@tanstack/react-query';

import {
    eventQueryKeys,
    type GetEventDetailsResponse,
    groupFightCards,
    useGetEventDetails,
} from '@/entities/event';

function findSheetContext(data: GetEventDetailsResponse | undefined, fightId: number) {
    const event = data?.event;
    if (!event) {
        return null;
    }
    const bouts = groupFightCards({ fightCards: event.fightCards }).flatMap(group => group.fights);
    const fight = [...bouts, ...(event.cancelledFights ?? [])].find(({ id }) => id === fightId);

    return fight ? { event, fight, bouts } : null;
}

function findCached(cached: [unknown, GetEventDetailsResponse | undefined][], fightId: number) {
    for (const [, data] of cached) {
        const found = findSheetContext(data, fightId);
        if (found) {
            return found;
        }
    }

    return null;
}

export function useSheetContext(fightId: number | null, eventSlug: string | null) {
    const queryClient = useQueryClient();
    const cachedContext =
        fightId === null
            ? null
            : findCached(
                  queryClient.getQueriesData<GetEventDetailsResponse>({
                      queryKey: eventQueryKeys.details(),
                  }),
                  fightId,
              );
    const { data } = useGetEventDetails(
        eventSlug ?? '',
        fightId !== null && cachedContext === null,
    );

    if (fightId === null) {
        return null;
    }

    return cachedContext ?? findSheetContext(data, fightId);
}
