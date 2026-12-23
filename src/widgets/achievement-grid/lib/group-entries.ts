import {
    ACHIEVEMENT_CATEGORIES,
    type AchievementCategory,
    type AchievementEntry,
} from '@/shared/api/mock/achievements/achievements';

import { COLUMNS } from '../config/grid-config';

export interface EntryGroup {
    category: AchievementCategory;
    rows: AchievementEntry[][];
}

function toRows(entries: AchievementEntry[]): AchievementEntry[][] {
    const rows: AchievementEntry[][] = [];
    for (let start = 0; start < entries.length; start += COLUMNS) {
        rows.push(entries.slice(start, start + COLUMNS));
    }
    return rows;
}

export function groupEntries(entries: AchievementEntry[]): EntryGroup[] {
    return ACHIEVEMENT_CATEGORIES.map(category => ({
        category,
        rows: toRows(entries.filter(entry => entry.category === category)),
    })).filter(group => group.rows.length > 0);
}
