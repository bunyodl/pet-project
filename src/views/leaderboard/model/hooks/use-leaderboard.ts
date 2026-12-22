import { useQuery } from '@tanstack/react-query';

import { useGetUserPredictionProfile } from '@/entities/prediction';

import { getLeaderboard } from '@/shared/api/mock/season-leaderboard/get-leaderboard';
import type {
    LeaderboardBoard,
    LeaderboardPlayer,
} from '@/shared/api/mock/season-leaderboard/leaderboard';
import { useFeature } from '@/shared/hooks/use-feature';

import { BOARD_FLAGS } from '../../config/leaderboard-config';
import { leaderboardKeys } from '../query-keys';

export function useLeaderboard(board: LeaderboardBoard) {
    const { enabled } = useFeature(BOARD_FLAGS[board]);
    const profile = useGetUserPredictionProfile();
    const stats = profile.data?.profile;
    const player: LeaderboardPlayer | undefined = stats && {
        totalXp: stats.totalXp,
        accuracy: stats.accuracy,
        picks: stats.wins + stats.losses,
    };

    return useQuery({
        queryKey: leaderboardKeys.board(board, player),
        queryFn: () => getLeaderboard(board, player),
        enabled: enabled && !profile.isLoading,
        networkMode: 'always',
        meta: { persist: false },
    });
}
