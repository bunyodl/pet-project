import { formatAccuracy } from '@/entities/prediction';

import type { LeaderboardBoard } from '@/shared/api/mock/season-leaderboard/leaderboard';

export function formatBoardValue(board: LeaderboardBoard, value: number) {
    if (board === 'accuracy') {
        return formatAccuracy(value);
    }
    return `${value.toLocaleString('en-US')} XP`;
}
