import { useQuery } from '@tanstack/react-query';

import type { PredictionProfile } from '@/entities/prediction';

import { getLeaderboard } from '@/shared/api/mock/season-leaderboard/get-leaderboard';
import type { LeaderboardPlayer } from '@/shared/api/mock/season-leaderboard/leaderboard';
import { useFeature } from '@/shared/hooks/use-feature';

import { myPredictionsHeaderKeys } from '../query-keys';

export function useSeasonStanding(profile: PredictionProfile) {
    const { enabled } = useFeature('seasonLeaderboard');
    const player: LeaderboardPlayer = {
        totalXp: profile.totalXp,
        accuracy: profile.accuracy,
        picks: profile.wins + profile.losses,
    };

    const { data } = useQuery({
        queryKey: myPredictionsHeaderKeys.seasonStanding(player),
        queryFn: () => getLeaderboard('season', player),
        enabled,
        networkMode: 'always',
        meta: { persist: false },
    });

    return enabled ? (data?.standing ?? null) : null;
}
