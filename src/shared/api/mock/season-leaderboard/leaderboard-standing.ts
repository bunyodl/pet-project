import type {
    LeaderboardBoard,
    LeaderboardPlayer,
    LeaderboardStanding,
} from '@/shared/api/mock/season-leaderboard/leaderboard';

export const MIN_ACCURACY_PICKS = 30;

const SEASON_XP_SHARE = 0.565;
const WEEKLY_RANK_GAIN = 100;

interface BoardModel {
    population: number;
    anchorValue: number;
    anchorRank: number;
    scale: number;
}

const MODELS: Record<LeaderboardBoard, BoardModel> = {
    season: { population: 3900, anchorValue: 612, anchorRank: 312, scale: 250 },
    'all-time': {
        population: 13000,
        anchorValue: 1084,
        anchorRank: 2341,
        scale: 3000,
    },
    accuracy: {
        population: 4000,
        anchorValue: 61.7,
        anchorRank: 488,
        scale: 2.1,
    },
};

function valueFor(board: LeaderboardBoard, player: LeaderboardPlayer) {
    if (board === 'season') return Math.round(player.totalXp * SEASON_XP_SHARE);
    return board === 'all-time' ? player.totalXp : player.accuracy;
}

export function buildStanding(
    board: LeaderboardBoard,
    player: LeaderboardPlayer,
): LeaderboardStanding | null {
    const value = valueFor(board, player);
    const unqualified =
        value <= 0 ||
        (board === 'accuracy' && player.picks < MIN_ACCURACY_PICKS);
    if (unqualified) return null;

    const { population, anchorValue, anchorRank, scale } = MODELS[board];
    const rank = Math.min(
        population,
        Math.max(
            1,
            Math.round(anchorRank * Math.exp((anchorValue - value) / scale)),
        ),
    );
    return {
        rank,
        topPercent: Math.max(1, Math.round((rank / population) * 100)),
        value,
        picks: player.picks,
        weeklyRankGain: board === 'season' ? WEEKLY_RANK_GAIN : 0,
    };
}
