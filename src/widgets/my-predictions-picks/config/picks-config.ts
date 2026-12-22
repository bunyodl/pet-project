import type { PicksTab } from '../types/pick-row.type';

export const EDIT_BADGE = 'Edit';
export const COUNTDOWN_WITHIN_MS = 7 * 24 * 60 * 60 * 1000;
export const CLOCK_STEP_MS = 60_000;
export const SKELETON_ROWS = ['row-1', 'row-2', 'row-3'] as const;

export const TAB_LABELS: Record<PicksTab, string> = {
    active: 'Active',
    past: 'Past',
    cards: 'Scorecards',
};

export const NO_MORE_PAGES = {
    hasNextPage: false,
    isFetchingNextPage: false,
    fetchNextPage: () => {},
};
