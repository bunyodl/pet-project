import type { AchievementEntry } from '@/shared/api/mock/achievements/achievements';
import { isMasked } from '@/shared/api/mock/achievements/badge-rarity';

import type { AchievementFilter } from '../config/achievements-config';

export function filterEntries(
    entries: AchievementEntry[],
    filter: AchievementFilter,
): AchievementEntry[] {
    if (filter === 'all') {
        return entries;
    }
    if (filter === 'hidden') {
        return entries.filter(entry => entry.category === 'Hidden');
    }
    return entries.filter(entry => entry.rarity === filter && !isMasked(entry));
}
