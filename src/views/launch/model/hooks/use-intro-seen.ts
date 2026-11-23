import { useQuery } from '@tanstack/react-query';

import { readIntroSeen } from '../../lib/intro-seen-storage';

export function useIntroSeen() {
    return useQuery({
        queryKey: ['first-run', 'intro-seen'],
        queryFn: readIntroSeen,
        staleTime: Number.POSITIVE_INFINITY,
        retry: false,
        meta: { persist: false },
    });
}
