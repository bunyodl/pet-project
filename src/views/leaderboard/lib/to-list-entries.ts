import type { LeaderboardListEntry } from '@/widgets/leaderboard-list';

import { formatAccuracy } from '@/entities/prediction';

import type {
    LeaderboardBoard,
    LeaderboardEntry,
} from '@/shared/api/mock/season-leaderboard/leaderboard';

import { formatBoardValue } from './format-board-value';

export function toListEntries(
    board: LeaderboardBoard,
    entries: LeaderboardEntry[],
): LeaderboardListEntry[] {
    return entries.map(entry => ({
        userId: entry.userId,
        rank: entry.rank,
        name: entry.displayName,
        tier: entry.tier,
        detail:
            board === 'accuracy'
                ? `${entry.picks} picks`
                : `${formatAccuracy(entry.accuracyPercent)} accuracy`,
        valueLabel: formatBoardValue(board, entry.value),
        achievement: entry.rarestAchievement,
    }));
}
