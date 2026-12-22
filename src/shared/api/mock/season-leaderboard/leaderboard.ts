import type {
    BadgeIconName,
    Rarity,
} from '@/shared/ui/achievement-badge-palette';
import type { TierName } from '@/shared/ui/tier-medal';

export const LEADERBOARD_BOARDS = ['season', 'all-time', 'accuracy'] as const;

export type LeaderboardBoard = (typeof LEADERBOARD_BOARDS)[number];

export interface LeaderboardAchievement {
    name: string;
    icon: BadgeIconName;
    rarity: Rarity;
}

export interface LeaderboardEntry {
    rank: number;
    userId: string;
    displayName: string;
    tier: TierName;
    value: number;
    accuracyPercent: number;
    picks: number;
    rarestAchievement: LeaderboardAchievement | null;
}

export interface LeaderboardPlayer {
    totalXp: number;
    accuracy: number;
    picks: number;
}

export interface LeaderboardStanding {
    rank: number;
    topPercent: number;
    value: number;
    picks: number;
    weeklyRankGain: number;
}

export interface Leaderboard {
    board: LeaderboardBoard;
    endsAt: string | null;
    entries: LeaderboardEntry[];
    standing: LeaderboardStanding | null;
}
