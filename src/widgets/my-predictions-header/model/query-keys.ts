import type { LeaderboardPlayer } from '@/shared/api/mock/season-leaderboard/leaderboard';

export const myPredictionsHeaderKeys = {
    all: ['my-predictions-header'] as const,
    seasonStanding: (player: LeaderboardPlayer) =>
        [...myPredictionsHeaderKeys.all, 'season-standing', player] as const,
    achievements: () =>
        [...myPredictionsHeaderKeys.all, 'achievements'] as const,
} as const;
