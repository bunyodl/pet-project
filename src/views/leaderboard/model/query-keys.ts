import type {
    LeaderboardBoard,
    LeaderboardPlayer,
} from '@/shared/api/mock/season-leaderboard/leaderboard';

export const leaderboardKeys = {
    all: ['leaderboard'] as const,
    board: (board: LeaderboardBoard, player: LeaderboardPlayer | undefined) =>
        [...leaderboardKeys.all, board, player] as const,
};
