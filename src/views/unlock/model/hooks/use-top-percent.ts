import { useQuery } from '@tanstack/react-query';

import type { PredictionProfile } from '@/entities/prediction';

import { getLeaderboard } from '@/shared/api/mock/season-leaderboard/get-leaderboard';
import type { LeaderboardPlayer } from '@/shared/api/mock/season-leaderboard/leaderboard';
import { useFeature } from '@/shared/hooks/use-feature';

import { unlockKeys } from '../query-keys';

export function useTopPercent(profile: PredictionProfile | undefined) {
    const { enabled } = useFeature('seasonLeaderboard');
    const player: LeaderboardPlayer | null = profile
        ? {
              totalXp: profile.totalXp,
              accuracy: profile.accuracy,
              picks: profile.wins + profile.losses,
          }
        : null;

    const { data } = useQuery({
        queryKey: unlockKeys.topPercent(player),
        queryFn: async () =>
            player
                ? ((await getLeaderboard('all-time', player)).standing
                      ?.topPercent ?? null)
                : null,
        enabled: enabled && player !== null,
        networkMode: 'always',
        meta: { persist: false },
    });

    return enabled ? (data ?? null) : null;
}
