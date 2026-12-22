import { useIsRestoring } from '@tanstack/react-query';

import { useGetEventsInfinite } from '@/entities/event';

import {
    FEATURED_LIST_PAGE_SIZE,
    FEATURED_LIST_PARAMS,
} from '../../config/featured-list';

export function useFeaturedListLoading() {
    const restoring = useIsRestoring();
    const list = useGetEventsInfinite(FEATURED_LIST_PARAMS, {
        initialPageSize: FEATURED_LIST_PAGE_SIZE,
    });

    return restoring || list.isLoading;
}
