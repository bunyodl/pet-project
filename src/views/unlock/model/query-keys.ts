import type { LeaderboardPlayer } from '@/shared/api/mock/season-leaderboard/leaderboard';

export const unlockKeys = {
    all: ['unlock'] as const,
    topPercent: (player: LeaderboardPlayer | null) =>
        [...unlockKeys.all, 'top-percent', player] as const,
    achievement: () => [...unlockKeys.all, 'achievement'] as const,
} as const;
