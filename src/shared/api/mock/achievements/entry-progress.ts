import type { AchievementEntry } from '@/shared/api/mock/achievements/achievements';

export function entryProgress(entry: AchievementEntry): string | null {
    if (entry.earnedAt !== null || entry.current === 0) {
        return null;
    }
    if (entry.category === 'Streaks') {
        return `Best: ${String(entry.current)}`;
    }
    if (entry.target === undefined) {
        return null;
    }
    return `${String(entry.current)}/${String(entry.target)}`;
}
