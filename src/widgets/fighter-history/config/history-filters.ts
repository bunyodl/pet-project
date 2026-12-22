import type { HistoryFilter, HistoryRow } from '../types/history.type';

export const INITIAL_ROW_COUNT = 6;

export const HISTORY_LEVELS = [
    { value: 'pro', label: 'Pro', noun: 'pro bouts' },
    { value: 'amateur', label: 'Amateur', noun: 'amateur bouts' },
] as const;

export const HISTORY_FILTERS: readonly {
    value: HistoryFilter;
    label: string;
    matches: (row: HistoryRow) => boolean;
}[] = [
    { value: 'all', label: 'All', matches: () => true },
    { value: 'wins', label: 'Wins', matches: row => row.result === 'W' },
    { value: 'losses', label: 'Losses', matches: row => row.result === 'L' },
    { value: 'title', label: 'Title Fights', matches: row => row.isForTitle },
];
