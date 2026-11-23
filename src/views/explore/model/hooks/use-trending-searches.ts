import { useQuery } from '@tanstack/react-query';

import { getTrending } from '@/shared/api/mock/trending/get-trending';
import { useFeature } from '@/shared/hooks/use-feature';

export function useTrendingSearches() {
    const { enabled } = useFeature('trending');

    return useQuery({
        queryKey: ['trending-searches'],
        queryFn: getTrending,
        enabled,
        meta: { persist: false },
    });
}
