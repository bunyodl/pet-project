import type { LeaderboardStanding } from '@/shared/api/mock/season-leaderboard/leaderboard';

import { TOP_500 } from '../config/my-predictions-header-config';

export function formatRankPill(standing: LeaderboardStanding): string {
    const rank = `#${standing.rank.toLocaleString('en-US')} this season`;
    return standing.rank <= TOP_500 ? `Top ${String(TOP_500)} · ${rank}` : rank;
}
