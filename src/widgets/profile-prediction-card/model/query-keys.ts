import type { LeaderboardPlayer } from '@/shared/api/mock/season-leaderboard/leaderboard';

export const profilePredictionCardKeys = {
    all: ['profile-prediction-card'] as const,
    seasonRank: (player: LeaderboardPlayer) =>
        [...profilePredictionCardKeys.all, 'season-rank', player] as const,
} as const;
