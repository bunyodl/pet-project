import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { addRecentSearch } from '../../lib/add-recent-search';
import {
    readRecentSearches,
    writeRecentSearches,
} from '../../lib/search-history-storage';
import { searchHistoryQueryKeys } from '../query-keys';

type Change = (recents: string[]) => string[];

export function useSearchHistory() {
    const queryClient = useQueryClient();
    const { data: recents = [] } = useQuery({
        queryKey: searchHistoryQueryKeys.all,
        queryFn: readRecentSearches,
        staleTime: Number.POSITIVE_INFINITY,
        meta: { persist: false },
    });
    const { mutate } = useMutation({
        mutationFn: async (change: Change) => {
            const current =
                queryClient.getQueryData<string[]>(
                    searchHistoryQueryKeys.all,
                ) ?? [];
            const next = change(current);
            await writeRecentSearches(next);
            return next;
        },
        onSuccess: next =>
            queryClient.setQueryData(searchHistoryQueryKeys.all, next),
        scope: { id: 'search-history' },
        meta: { silentError: true },
    });

    return {
        recents,
        add: (search: string) => mutate(list => addRecentSearch(list, search)),
        remove: (search: string) =>
            mutate(list => list.filter(recent => recent !== search)),
        clear: () => mutate(() => []),
    };
}
