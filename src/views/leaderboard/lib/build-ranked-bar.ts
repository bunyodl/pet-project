import type { MeBarContent } from '@/widgets/leaderboard-me-bar';

import type {
    LeaderboardBoard,
    LeaderboardStanding,
} from '@/shared/api/mock/season-leaderboard/leaderboard';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';

import { formatBoardValue } from './format-board-value';

function formatDetail(board: LeaderboardBoard, standing: LeaderboardStanding) {
    if (board === 'all-time') {
        return `Top ${standing.topPercent}%`;
    }
    if (board === 'accuracy') {
        return `${standing.picks} picks · Top ${standing.topPercent}%`;
    }
    const gain =
        standing.weeklyRankGain > 0
            ? ` · ▲${standing.weeklyRankGain} this week`
            : '';
    return `Top ${standing.topPercent}%${gain}`;
}

export function buildRankedBar(
    board: LeaderboardBoard,
    standing: LeaderboardStanding,
    name: string,
): MeBarContent {
    return {
        rank: `#${standing.rank.toLocaleString('en-US')}`,
        initials: initialsFormatter(name),
        title: `You · ${name}`,
        detail: formatDetail(board, standing),
        value: formatBoardValue(board, standing.value),
    };
}
