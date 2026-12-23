import { useQueryClient } from '@tanstack/react-query';

import { eventQueryKeys, useGetEventsInfinite } from '@/entities/event';

import { useIsOnline } from '@/shared/hooks/use-is-online';
import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { requireOnline } from '@/shared/lib/offline/require-online';

import { EVENTS_QUERY, LOAD_ERROR_MESSAGE, PAGE_SIZE } from '../../config/explore-events-config';
import { buildExploreEvents } from '../../lib/build-explore-events';
import { matchesDiscipline } from '../../lib/matches-discipline';
import type { DisciplineFilter } from '../../types/explore-events.type';

const EVENTS_QUERY_KEY = eventQueryKeys.infiniteList(EVENTS_QUERY);

export function useExploreEvents(discipline: DisciplineFilter) {
    const queryClient = useQueryClient();
    const online = useIsOnline();
    const { events, isLoading, error, hasNextPage, isFetchingNextPage, fetchNextPage } =
        useGetEventsInfinite(EVENTS_QUERY, {
            initialPageSize: PAGE_SIZE,
            pageSize: PAGE_SIZE,
        });

    const refetch = () => queryClient.refetchQueries({ queryKey: EVENTS_QUERY_KEY });
    const { refreshing, onRefresh } = usePullToRefresh(refetch);

    const waitsOffline =
        !isLoading && queryClient.getQueryState(EVENTS_QUERY_KEY)?.status === 'pending';
    const offline = events.length === 0 && (waitsOffline || (error !== null && !online));
    const failed = events.length === 0 && !offline && error !== null;

    const { items, months } = buildExploreEvents(
        events.filter(event => matchesDiscipline(event, discipline)),
    );

    return {
        items,
        months,
        isLoading: isLoading && events.length === 0,
        errorMessage: failed ? LOAD_ERROR_MESSAGE : null,
        offline,
        hasNextPage,
        isFetchingNextPage,
        fetchNextPage,
        retry: () => {
            if (requireOnline()) {
                void refetch();
            }
        },
        refreshing,
        onRefresh,
    };
}
