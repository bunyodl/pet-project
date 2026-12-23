import type { AchievementEntry } from '@/shared/api/mock/achievements/achievements';

function share(entry: AchievementEntry): number {
    return entry.target === undefined ? 0 : entry.current / entry.target;
}

function findClosest(entries: AchievementEntry[]): AchievementEntry | null {
    let closest: AchievementEntry | null = null;
    for (const entry of entries) {
        const open = entry.earnedAt === null && entry.category !== 'Streaks';
        if (open && share(entry) > 0) {
            if (closest === null || share(entry) > share(closest)) {
                closest = entry;
            }
        }
    }
    return closest;
}

export interface EntriesSummary {
    earned: number;
    total: number;
    hiddenTotal: number;
    hiddenLeft: number;
    closest: AchievementEntry | null;
}

export function summarizeEntries(entries: AchievementEntry[]): EntriesSummary {
    const hidden = entries.filter(entry => entry.category === 'Hidden');
    return {
        earned: entries.filter(entry => entry.earnedAt !== null).length,
        total: entries.length,
        hiddenTotal: hidden.length,
        hiddenLeft: hidden.filter(entry => entry.earnedAt === null).length,
        closest: findClosest(entries),
    };
}
