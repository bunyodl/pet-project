import { useQueryClient } from '@tanstack/react-query';

import { eventQueryKeys, useGetEventDetails, useGetEventsInfinite } from '@/entities/event';

import { toResultRows } from '../../lib/to-result-rows';
import type { ResultRowData } from '../../types/result-row-data.type';

const LIST_PARAMS = { status: 'finished', dateAsc: false } as const;
const PAGE_SIZE = 10;

type RecentResultsState =
    | { status: 'loading' }
    | { status: 'error'; retry: () => void }
    | { status: 'empty' }
    | { status: 'ready'; rows: ResultRowData[] };

export function useRecentResults(): RecentResultsState {
    const queryClient = useQueryClient();
    const list = useGetEventsInfinite(LIST_PARAMS, {
        initialPageSize: PAGE_SIZE,
        pageSize: PAGE_SIZE,
    });
    const latest = list.events[0];
    const details = useGetEventDetails(latest?.slug ?? '', Boolean(latest));

    const retry = () => {
        void queryClient.refetchQueries({
            queryKey: eventQueryKeys.infiniteList(LIST_PARAMS),
        });
        if (latest) {
            void details.refetch();
        }
    };

    if ((list.error && !latest) || (details.error && !details.data)) {
        return { status: 'error', retry };
    }
    if (list.isLoading || (latest && details.isLoading)) {
        return { status: 'loading' };
    }
    const rows = details.data ? toResultRows(details.data.event) : [];
    if (rows.length === 0) {
        return { status: 'empty' };
    }
    return { status: 'ready', rows };
}
