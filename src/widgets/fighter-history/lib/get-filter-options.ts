import type { FilterChipOption } from '@/shared/ui/filter-chips';

import { HISTORY_FILTERS } from '../config/history-filters';
import type { HistoryFilter, HistoryRow } from '../types/history.type';

export function getFilterOptions(
    rows: HistoryRow[],
): FilterChipOption<HistoryFilter>[] {
    return HISTORY_FILTERS.flatMap(filter => {
        const count = rows.filter(filter.matches).length;

        return count > 0
            ? [{ value: filter.value, label: `${filter.label} · ${count}` }]
            : [];
    });
}

export function filterRows(
    rows: HistoryRow[],
    filter: HistoryFilter,
): HistoryRow[] {
    const matches = HISTORY_FILTERS.find(
        item => item.value === filter,
    )?.matches;

    return matches ? rows.filter(matches) : rows;
}
