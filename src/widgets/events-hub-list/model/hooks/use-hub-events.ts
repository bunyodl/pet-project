import { useQueryClient } from '@tanstack/react-query';

import { eventQueryKeys, useGetEventsInfinite } from '@/entities/event';

import { PAGE_SIZE } from '../../config/hub-list-config';
import { matchesCategory } from '../../lib/matches-category';
import type { HubFilters, HubStatus } from '../../types/hub-list.type';

export function useHubEvents(status: HubStatus, filters: HubFilters) {
    const queryClient = useQueryClient();
    const params = {
        status,
        dateAsc: status === 'scheduled',
        organizationId: filters.organizationId ?? undefined,
        regionId: filters.regionId ?? undefined,
    };
    const queryKey = eventQueryKeys.infiniteList(params);
    const query = useGetEventsInfinite(params, {
        initialPageSize: PAGE_SIZE,
        pageSize: PAGE_SIZE,
    });
    const events = query.events.filter(event =>
        matchesCategory(event, filters.category),
    );

    return {
        events,
        isLoading: query.isLoading && query.events.length === 0,
        error: query.error,
        hasNextPage: query.hasNextPage,
        isFetchingNextPage: query.isFetchingNextPage,
        fetchNextPage: query.fetchNextPage,
        refetch: () => queryClient.refetchQueries({ queryKey }),
        updatedAt: queryClient.getQueryState(queryKey)?.dataUpdatedAt ?? null,
    };
}
