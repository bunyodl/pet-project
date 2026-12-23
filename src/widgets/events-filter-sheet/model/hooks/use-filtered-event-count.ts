import { useQuery } from '@tanstack/react-query';

import { eventQueryKeys, getEvents } from '@/entities/event';

import { unwrap } from '@/shared/api/unwrap';

import type { FilterSheetValue, FilterStatus } from '../../types/filter-sheet.type';

export function useFilteredEventCount(
    status: FilterStatus,
    value: FilterSheetValue,
    enabled: boolean,
) {
    const params = {
        status,
        organizationId: value.organizationId ?? undefined,
        regionId: value.regionId ?? undefined,
        limit: 1,
    };

    return useQuery({
        queryKey: eventQueryKeys.list(params),
        queryFn: async () =>
            unwrap(await getEvents(params), "We couldn't count the events. Try again.").eventCount,
        enabled,
        meta: { persist: false },
    });
}
