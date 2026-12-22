import type { LeaderboardPlayer } from '@/shared/api/mock/season-leaderboard/leaderboard';

export const recapHeaderKeys = {
    all: ['recap-header'] as const,
    rankChange: (player: LeaderboardPlayer | null, tonightXp: number) =>
        [...recapHeaderKeys.all, 'rank-change', player, tonightXp] as const,
} as const;
