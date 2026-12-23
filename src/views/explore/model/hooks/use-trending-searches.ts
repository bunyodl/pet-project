import { useQuery } from '@tanstack/react-query';

import { getTrending } from '@/shared/api/mock/trending/get-trending';
import { useFeature } from '@/shared/hooks/use-feature';

import { trendingSearchesKeys } from '../query-keys';

export function useTrendingSearches() {
    const { enabled } = useFeature('trending');

    return useQuery({
        queryKey: trendingSearchesKeys.all,
        queryFn: getTrending,
        enabled,
        meta: { persist: false },
    });
}
