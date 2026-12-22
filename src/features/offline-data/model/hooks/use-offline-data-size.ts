import { useQuery } from '@tanstack/react-query';

import { readOfflineDataSize } from '../offline-data-storage';
import { offlineDataKeys } from '../query-keys';

export function useOfflineDataSize() {
    return useQuery({
        queryKey: offlineDataKeys.size(),
        queryFn: readOfflineDataSize,
        networkMode: 'always',
        staleTime: 0,
        refetchOnMount: 'always',
        meta: { persist: false },
    });
}
