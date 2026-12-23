import type { AchievementCategory } from '@/shared/api/mock/achievements/achievements';

export function groupTitle(
    category: AchievementCategory,
    hiddenLeft: number,
    hiddenTotal: number,
): string {
    if (category !== 'Hidden') {
        return category;
    }
    if (hiddenLeft === 0) {
        return `Hidden · all ${String(hiddenTotal)} found`;
    }
    return `Hidden · ${String(hiddenLeft)} of ${String(hiddenTotal)} left to find`;
}
