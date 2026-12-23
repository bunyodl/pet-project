import type { LeaderboardBoard } from '@/shared/api/mock/season-leaderboard/leaderboard';
import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import type { FeatureName } from '@/shared/config/feature-flags/registry';

export const BOARD_LABELS: Record<LeaderboardBoard, string> = {
    season: 'Season',
    'all-time': 'All-Time',
    accuracy: 'Accuracy',
};

export const BOARD_FLAGS: Record<LeaderboardBoard, FeatureName> = {
    season: 'seasonLeaderboard',
    'all-time': 'seasonLeaderboard',
    accuracy: 'accuracyLeaderboard',
};

export const BOARDS = (Object.keys(BOARD_LABELS) as LeaderboardBoard[]).filter(board =>
    isFeatureEnabled(BOARD_FLAGS[board]),
);

export const TAB_HEIGHT_CLASS = 'h-11';
export const CLOCK_STEP_MS = 60_000;
export const MS_PER_HOUR = 3_600_000;
export const HOURS_PER_DAY = 24;
export const PODIUM_SIZE = 3;
export const SKELETON_ROWS = [1, 2, 3, 4, 5, 6];
