import { useQuery } from '@tanstack/react-query';

import { getSeasonLeaderboard } from '@/shared/api/mock/season-leaderboard/get-season-leaderboard';
import { useFeature } from '@/shared/config/feature-flags/use-feature';

export function useSeasonLeaderboard() {
    const { enabled } = useFeature('seasonLeaderboard');
    return useQuery({
        queryKey: ['season-leaderboard'],
        queryFn: getSeasonLeaderboard,
        enabled,
        meta: { persist: false },
    });
}
