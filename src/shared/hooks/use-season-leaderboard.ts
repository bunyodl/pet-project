import { useQuery } from '@tanstack/react-query';

import { getLeaderboard } from '@/shared/api/mock/season-leaderboard/get-leaderboard';
import { useFeature } from '@/shared/hooks/use-feature';

export function useSeasonLeaderboard() {
    const { enabled } = useFeature('seasonLeaderboard');
    return useQuery({
        queryKey: ['season-leaderboard'],
        queryFn: () => getLeaderboard('season'),
        enabled,
        meta: { persist: false },
    });
}
