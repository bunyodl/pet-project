import { useQuery } from '@tanstack/react-query';

import type { FansVsJudgesRequest } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';
import { getFansVsJudges } from '@/shared/api/mock/fans-vs-judges/get-fans-vs-judges';
import { useFeature } from '@/shared/hooks/use-feature';

import { fansVsJudgesKeys } from '../query-keys';

export function useFansVsJudges(request: FansVsJudgesRequest) {
    const { enabled } = useFeature('fansVsJudges');

    return useQuery({
        queryKey: fansVsJudgesKeys.fight(request),
        queryFn: () => getFansVsJudges(request),
        enabled,
        staleTime: Number.POSITIVE_INFINITY,
        networkMode: 'always',
        meta: { persist: false },
    });
}
