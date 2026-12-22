import type { AchievementEntry } from '@/shared/api/mock/achievements/achievements';

export function pinLabel(entry: AchievementEntry): string {
    return entry.tierLabel === undefined
        ? entry.name
        : `${entry.name} ${entry.tierLabel}`;
}
