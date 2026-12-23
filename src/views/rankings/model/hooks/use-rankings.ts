import { useQuery } from '@tanstack/react-query';

import { getRankings } from '@/shared/api/mock/rankings/get-rankings';
import { useFeature } from '@/shared/hooks/use-feature';

import { rankingsKeys } from '../query-keys';

export function useRankings(weightClass: string) {
    const { enabled } = useFeature('rankings');
    return useQuery({
        queryKey: rankingsKeys.weightClass(weightClass),
        queryFn: () => getRankings(weightClass),
        enabled,
        meta: { persist: false },
    });
}
