import { useQueryClient } from '@tanstack/react-query';

import {
    eventQueryKeys,
    useGetEventDetails,
    useGetEventsInfinite,
} from '@/entities/event';

import { useFeature } from '@/shared/hooks/use-feature';

import { pickFeaturedEvent } from '../../lib/pick-featured-event';
import { toFeaturedEventData } from '../../lib/to-featured-event-data';
import type { FeaturedEventData } from '../../types/featured-event-data.type';

const LIST_PARAMS = { status: 'scheduled', dateAsc: true } as const;

type FeaturedEventState =
    | { status: 'loading' }
    | { status: 'error'; retry: () => void }
    | { status: 'empty' }
    | { status: 'ready'; event: FeaturedEventData };

export function useFeaturedEvent(): FeaturedEventState {
    const queryClient = useQueryClient();
    const predictions = useFeature('predictions');
    const list = useGetEventsInfinite(LIST_PARAMS, { initialPageSize: 10 });
    const summary = pickFeaturedEvent(list.events);
    const details = useGetEventDetails(summary?.slug ?? '', Boolean(summary));

    const retry = () =>
        queryClient.refetchQueries({
            queryKey: eventQueryKeys.infiniteList(LIST_PARAMS),
        });

    if (list.error && !summary) {
        return { status: 'error', retry };
    }
    if (list.isLoading || (summary && details.isLoading)) {
        return { status: 'loading' };
    }
    if (!summary) {
        return { status: 'empty' };
    }
    return {
        status: 'ready',
        event: toFeaturedEventData(
            summary,
            details.data?.event,
            predictions.enabled,
        ),
    };
}

export type { FeaturedEventState };
