import type { AchievementEntry } from '@/shared/api/mock/achievements/achievements';
import type { Rarity } from '@/shared/ui/achievement-badge-palette';

export function isMasked(entry: AchievementEntry): boolean {
    return entry.category === 'Hidden' && entry.earnedAt === null;
}

export function badgeRarity(entry: AchievementEntry): Rarity {
    if (isMasked(entry)) {
        return 'hidden';
    }
    return entry.earnedAt === null ? 'locked' : entry.rarity;
}
