import { useQuery } from '@tanstack/react-query';

import { readLastSeenLevel } from '../last-seen-level-storage';
import { predictionRecapKeys } from '../query-keys';

export function useLastSeenLevel(scope: string | null) {
    return useQuery({
        queryKey: predictionRecapKeys.lastSeenLevel(scope ?? ''),
        queryFn: () => readLastSeenLevel(scope ?? ''),
        enabled: scope !== null,
        staleTime: Number.POSITIVE_INFINITY,
        networkMode: 'always',
        meta: { persist: false },
    });
}
