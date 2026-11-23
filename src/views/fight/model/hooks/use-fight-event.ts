import { useQueryClient } from '@tanstack/react-query';

import {
    eventQueryKeys,
    type GetEventDetailsResponse,
    useGetEventDetails,
} from '@/entities/event';
import { useGetFighterDetails } from '@/entities/fighter';

import { findEventWithFight } from '../../lib/find-event-with-fight';
import { findFightEventSlug } from '../../lib/find-fight-event-slug';
import type { FightRecord } from '../../types/fight-record.type';

export function useFightEvent(fight: FightRecord) {
    const queryClient = useQueryClient();
    const cachedEvent = findEventWithFight({
        events: queryClient
            .getQueriesData<GetEventDetailsResponse>({
                queryKey: eventQueryKeys.details(),
            })
            .map(([, data]) => data?.event),
        fightId: fight.id,
    });
    const fighter = useGetFighterDetails({
        fighterSlug: cachedEvent ? '' : (fight.fighter1.slug ?? ''),
    });
    const slug =
        cachedEvent?.slug ??
        (fighter.data
            ? findFightEventSlug({
                  fighterDetails: fighter.data.fighterDetails,
                  fightId: fight.id,
              })
            : undefined);
    const details = useGetEventDetails(slug ?? '', slug !== undefined);
    const event = details.data?.event ?? cachedEvent;
    const failed =
        details.isError ||
        fighter.isError ||
        (fighter.isSuccess && slug === undefined);

    return {
        event,
        status: event ? 'ready' : failed ? 'error' : 'pending',
        retry: () => {
            void fighter.refetch();
            void details.refetch();
        },
    } as const;
}
