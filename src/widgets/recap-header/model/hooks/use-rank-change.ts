import { useQuery } from '@tanstack/react-query';

import type { PredictionProfile } from '@/entities/prediction';

import { getLeaderboard } from '@/shared/api/mock/season-leaderboard/get-leaderboard';
import type { LeaderboardPlayer } from '@/shared/api/mock/season-leaderboard/leaderboard';
import { useFeature } from '@/shared/hooks/use-feature';

import type { RankChange } from '../../types/rank-change.type';
import { recapHeaderKeys } from '../query-keys';

async function loadRankChange(
    player: LeaderboardPlayer,
    tonightXp: number,
): Promise<RankChange | null> {
    const [before, after] = await Promise.all([
        getLeaderboard('season', {
            ...player,
            totalXp: Math.max(0, player.totalXp - tonightXp),
        }),
        getLeaderboard('season', player),
    ]);
    return before.standing && after.standing
        ? { from: before.standing.rank, to: after.standing.rank }
        : null;
}

export function useRankChange(
    profile: PredictionProfile | undefined,
    tonightXp: number,
) {
    const { enabled } = useFeature('seasonLeaderboard');
    const player: LeaderboardPlayer | null = profile
        ? {
              totalXp: profile.totalXp,
              accuracy: profile.accuracy,
              picks: profile.wins + profile.losses,
          }
        : null;

    const { data } = useQuery({
        queryKey: recapHeaderKeys.rankChange(player, tonightXp),
        queryFn: () =>
            player ? loadRankChange(player, tonightXp) : Promise.resolve(null),
        enabled: enabled && player !== null,
        networkMode: 'always',
        meta: { persist: false },
    });

    return enabled ? (data ?? null) : null;
}
