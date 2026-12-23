import type { LeaderboardBoard } from '@/shared/api/mock/season-leaderboard/leaderboard';
import { MIN_ACCURACY_PICKS } from '@/shared/api/mock/season-leaderboard/leaderboard-standing';
import { MONTH_NAMES } from '@/shared/lib/dates/month-names';

export function formatCaption(board: LeaderboardBoard, now: number) {
    if (board === 'all-time') {
        return 'All-Time · total XP';
    }
    if (board === 'accuracy') {
        return `Accuracy · ${MIN_ACCURACY_PICKS}+ picks this season`;
    }
    const month = MONTH_NAMES[new Date(now).getMonth()];
    return `${month} Season · XP earned this month`;
}
