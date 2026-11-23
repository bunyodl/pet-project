import { useQueryClient } from '@tanstack/react-query';

import { eventQueryKeys, useGetEventsInfinite } from '@/entities/event';

import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { OFFLINE_ACTION_MESSAGE } from '@/shared/lib/offline/require-online';

import { EVENTS_QUERY, PAGE_SIZE } from '../../config/explore-events-config';
import { buildExploreEvents } from '../../lib/build-explore-events';
import { matchesDiscipline } from '../../lib/matches-discipline';
import type { DisciplineFilter } from '../../types/explore-events.type';

const LOAD_ERROR_MESSAGE =
    'Something went wrong on our side. Please try again in a moment.';

export function useExploreEvents(discipline: DisciplineFilter) {
    const queryClient = useQueryClient();
    const {
        events,
        isLoading,
        error,
        hasNextPage,
        isFetchingNextPage,
        fetchNextPage,
    } = useGetEventsInfinite(EVENTS_QUERY, {
        initialPageSize: PAGE_SIZE,
        pageSize: PAGE_SIZE,
    });

    const refetch = () =>
        queryClient.refetchQueries({
            queryKey: eventQueryKeys.infiniteList(EVENTS_QUERY),
        });
    const { refreshing, onRefresh } = usePullToRefresh(refetch);

    const waitsOffline =
        !isLoading &&
        queryClient.getQueryState(eventQueryKeys.infiniteList(EVENTS_QUERY))
            ?.status === 'pending';
    let errorMessage: string | null = null;
    if (events.length === 0) {
        if (error) errorMessage = LOAD_ERROR_MESSAGE;
        else if (waitsOffline) errorMessage = OFFLINE_ACTION_MESSAGE;
    }

    const { items, months } = buildExploreEvents(
        events.filter(event => matchesDiscipline(event, discipline)),
    );

    return {
        items,
        months,
        isLoading: isLoading && events.length === 0,
        errorMessage,
        hasNextPage,
        isFetchingNextPage,
        fetchNextPage,
        refetch,
        refreshing,
        onRefresh,
    };
}
