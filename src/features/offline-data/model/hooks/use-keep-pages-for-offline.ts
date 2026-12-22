import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import {
    getKeepPagesForOffline,
    setKeepPagesForOffline,
} from '@/shared/lib/offline/query-persistence';

import { offlineDataKeys } from '../query-keys';

export function useKeepPagesForOffline() {
    const queryClient = useQueryClient();
    const { data } = useQuery({
        queryKey: offlineDataKeys.keepPages(),
        queryFn: getKeepPagesForOffline,
        networkMode: 'always',
        staleTime: Number.POSITIVE_INFINITY,
        meta: { persist: false },
    });
    const { mutate } = useMutation({
        mutationFn: setKeepPagesForOffline,
        onMutate: on => {
            queryClient.setQueryData(offlineDataKeys.keepPages(), on);
        },
        onError: (_error, on) => {
            queryClient.setQueryData(offlineDataKeys.keepPages(), !on);
        },
    });

    return { keepPages: data ?? true, setKeepPages: mutate };
}
