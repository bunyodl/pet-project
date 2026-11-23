import type {
    SeasonLeaderboard,
    SeasonLeaderboardEntry,
} from '@/shared/api/mock/season-leaderboard/season-leaderboard';

function entry(
    rank: number,
    displayName: string,
    tier: string,
    xp: number,
    accuracyPercent: number,
    rarestAchievement: string | null,
): SeasonLeaderboardEntry {
    return {
        rank,
        userId: `mock-user-${rank}`,
        displayName,
        tier,
        xp,
        accuracyPercent,
        rarestAchievement,
    };
}

export const seasonLeaderboardData: SeasonLeaderboard = {
    seasonLabel: 'November Season',
    endsAt: '2026-12-01T00:00:00.000Z',
    entries: [
        entry(1, 'Dana Whitfield', 'Champion', 1840, 71.2, 'Season Champion'),
        entry(2, 'Marcus Oyelaran', 'Champion', 1715, 69.8, 'Perfect Night'),
        entry(3, 'Sofia Brandt', 'Challenger', 1660, 68.4, 'Giant Slayer'),
        entry(4, 'Leo Park', 'Champion', 1490, 71.2, 'Perfect Card'),
        entry(5, 'Imani Cole', 'Challenger', 1425, 66.9, 'Streak 20'),
        entry(6, 'Tomas Reyes', 'Contender', 1380, 64.1, 'Method Master'),
        entry(7, 'Yuki Tanaka', 'Contender', 1310, 65.7, null),
        entry(8, 'Ravi Menon', 'Challenger', 1255, 63.3, 'Underdog Hunter'),
        entry(9, 'Elena Kowalski', 'Prospect', 1190, 62.5, null),
        entry(10, 'Chidi Eze', 'Contender', 1142, 61.8, 'Ringside Judge'),
    ],
    me: { rank: 312, topPercent: 8, xp: 612, accuracyPercent: 61.7 },
};
