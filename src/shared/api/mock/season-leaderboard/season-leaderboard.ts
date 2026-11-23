export interface SeasonLeaderboardEntry {
    rank: number;
    userId: string;
    displayName: string;
    tier: string;
    xp: number;
    accuracyPercent: number;
    rarestAchievement: string | null;
}

export interface SeasonLeaderboard {
    seasonLabel: string;
    endsAt: string;
    entries: SeasonLeaderboardEntry[];
    me: {
        rank: number;
        topPercent: number;
        xp: number;
        accuracyPercent: number;
    };
}
