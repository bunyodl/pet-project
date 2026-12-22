import { catalog } from '@/shared/api/mock/achievements/catalog';
import type {
    Leaderboard,
    LeaderboardAchievement,
    LeaderboardBoard,
    LeaderboardEntry,
    LeaderboardPlayer,
} from '@/shared/api/mock/season-leaderboard/leaderboard';
import {
    LEADERBOARD_PEOPLE,
    type LeaderboardPerson,
    tierForXp,
} from '@/shared/api/mock/season-leaderboard/leaderboard-people';
import { buildStanding } from '@/shared/api/mock/season-leaderboard/leaderboard-standing';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';
import type { FeatureName } from '@/shared/config/feature-flags/registry';

const BOARD_FLAGS: Record<LeaderboardBoard, FeatureName> = {
    season: 'seasonLeaderboard',
    'all-time': 'seasonLeaderboard',
    accuracy: 'accuracyLeaderboard',
};

const BOARD_VALUES: Record<
    LeaderboardBoard,
    (person: LeaderboardPerson) => number
> = {
    season: person => person.season,
    'all-time': person => person.allTime,
    accuracy: person => person.accuracy,
};

const DEFAULT_PLAYER: LeaderboardPlayer = {
    totalXp: 1084,
    accuracy: 61.7,
    picks: 120,
};

function achievementFor(id: string | null): LeaderboardAchievement | null {
    const def = catalog.find(item => item.id === id);
    return def ? { name: def.name, icon: def.icon, rarity: def.rarity } : null;
}

function seasonEnd(): string {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth() + 1, 1).toISOString();
}

function buildLeaderboard(
    board: LeaderboardBoard,
    player: LeaderboardPlayer,
): Leaderboard {
    const boardValue = BOARD_VALUES[board];
    const entries: LeaderboardEntry[] = [...LEADERBOARD_PEOPLE]
        .sort((a, b) => boardValue(b) - boardValue(a))
        .map((person, index) => ({
            rank: index + 1,
            userId: `mock-user-${person.name}`,
            displayName: person.name,
            tier: tierForXp(person.allTime),
            value: boardValue(person),
            accuracyPercent: person.accuracy,
            picks: person.picks,
            rarestAchievement: achievementFor(person.achievementId),
        }));

    return {
        board,
        endsAt: board === 'season' ? seasonEnd() : null,
        entries,
        standing: buildStanding(board, player),
    };
}

export function getLeaderboard(
    board: LeaderboardBoard,
    player: LeaderboardPlayer = DEFAULT_PLAYER,
): Promise<Leaderboard> {
    if (getFeatureSource(BOARD_FLAGS[board]) === 'mock') {
        return withLatency(buildLeaderboard(board, player));
    }
    return Promise.reject(
        new Error(`The ${board} leaderboard has no API yet.`),
    );
}
