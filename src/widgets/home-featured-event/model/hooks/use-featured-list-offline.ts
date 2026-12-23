import { useIsRestoring } from '@tanstack/react-query';

import { useGetEventsInfinite } from '@/entities/event';

import { useIsOnline } from '@/shared/hooks/use-is-online';

import { FEATURED_LIST_PAGE_SIZE, FEATURED_LIST_PARAMS } from '../../config/featured-list';

export function useFeaturedListOffline() {
    const online = useIsOnline();
    const restoring = useIsRestoring();
    const list = useGetEventsInfinite(FEATURED_LIST_PARAMS, {
        initialPageSize: FEATURED_LIST_PAGE_SIZE,
    });

    return !online && !restoring && !list.error && list.events.length === 0;
}
