import { useQuery } from '@tanstack/react-query';

import { readIntroSeen } from '@/shared/lib/first-run/intro-seen-storage';

export function useIntroSeen() {
    return useQuery({
        queryKey: ['first-run', 'intro-seen'],
        queryFn: readIntroSeen,
        staleTime: Number.POSITIVE_INFINITY,
        retry: false,
        meta: { persist: false },
    });
}
