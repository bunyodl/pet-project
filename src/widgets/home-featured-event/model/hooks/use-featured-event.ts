import { useQueryClient } from '@tanstack/react-query';

import {
    eventQueryKeys,
    useGetEventDetails,
    useGetEventsInfinite,
} from '@/entities/event';

import { useFeature } from '@/shared/hooks/use-feature';

import {
    FEATURED_LIST_PAGE_SIZE,
    FEATURED_LIST_PARAMS,
} from '../../config/featured-list';
import { pickFeaturedEvent } from '../../lib/pick-featured-event';
import { toFeaturedEventData } from '../../lib/to-featured-event-data';
import type { FeaturedEventData } from '../../types/featured-event-data.type';

type FeaturedEventState =
    | { status: 'loading' }
    | { status: 'error'; retry: () => void }
    | { status: 'empty' }
    | { status: 'ready'; event: FeaturedEventData };

export function useFeaturedEvent(): FeaturedEventState {
    const queryClient = useQueryClient();
    const predictions = useFeature('predictions');
    const list = useGetEventsInfinite(FEATURED_LIST_PARAMS, {
        initialPageSize: FEATURED_LIST_PAGE_SIZE,
    });
    const summary = pickFeaturedEvent(list.events);
    const details = useGetEventDetails(summary?.slug ?? '', Boolean(summary));

    const retry = () =>
        queryClient.refetchQueries({
            queryKey: eventQueryKeys.infiniteList(FEATURED_LIST_PARAMS),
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
