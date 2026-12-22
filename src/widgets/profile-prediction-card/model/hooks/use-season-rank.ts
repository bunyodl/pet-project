import { useQuery } from '@tanstack/react-query';

import type { PredictionProfile } from '@/entities/prediction';

import { getLeaderboard } from '@/shared/api/mock/season-leaderboard/get-leaderboard';
import type { LeaderboardPlayer } from '@/shared/api/mock/season-leaderboard/leaderboard';
import { useFeature } from '@/shared/hooks/use-feature';

import { profilePredictionCardKeys } from '../query-keys';

const NO_PROFILE: LeaderboardPlayer = { totalXp: 0, accuracy: 0, picks: 0 };

export function useSeasonRank(
    profile: PredictionProfile | undefined,
): number | null {
    const { enabled } = useFeature('seasonLeaderboard');
    const player: LeaderboardPlayer = profile
        ? {
              totalXp: profile.totalXp,
              accuracy: profile.accuracy,
              picks: profile.wins + profile.losses,
          }
        : NO_PROFILE;

    const { data } = useQuery({
        queryKey: profilePredictionCardKeys.seasonRank(player),
        queryFn: () => getLeaderboard('season', player),
        enabled: enabled && profile !== undefined,
        networkMode: 'always',
        meta: { persist: false },
    });

    return enabled ? (data?.standing?.rank ?? null) : null;
}
