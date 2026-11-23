import { useQuery } from '@tanstack/react-query';

import { getRankings } from '@/shared/api/mock/rankings/get-rankings';
import { useFeature } from '@/shared/hooks/use-feature';

export function useRankings(weightClass: string) {
    const { enabled } = useFeature('rankings');
    return useQuery({
        queryKey: ['rankings', weightClass],
        queryFn: () => getRankings(weightClass),
        enabled,
        meta: { persist: false },
    });
}
