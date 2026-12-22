import type { HistoryRow, HistoryYearGroup } from '../types/history.type';

const UNDATED = { key: 'undated', label: 'Date unknown' };

export function groupByYear(rows: HistoryRow[]): HistoryYearGroup[] {
    const groups: HistoryYearGroup[] = [];

    for (const row of rows) {
        const year = row.date ? String(row.date.getFullYear()) : null;
        const key = year ?? UNDATED.key;
        const last = groups.at(-1);

        if (last?.key === key) {
            last.rows.push(row);
        } else {
            groups.push({ key, label: year ?? UNDATED.label, rows: [row] });
        }
    }

    return groups;
}
