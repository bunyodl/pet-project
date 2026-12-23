import type { AchievementEntry } from '@/shared/api/mock/achievements/achievements';
import { isMasked } from '@/shared/api/mock/achievements/badge-rarity';
import { entryProgress } from '@/shared/api/mock/achievements/entry-progress';
import { formatDateOnly } from '@/shared/lib/dates/format-date-only';

const SHORT_DATE = { month: 'short', day: 'numeric' } as const;

function capitalise(word: string): string {
    return `${word.charAt(0).toUpperCase()}${word.slice(1)}`;
}

export function rarityLabel(entry: AchievementEntry): string {
    if (isMasked(entry)) {
        return 'Hidden';
    }
    const rarity = capitalise(entry.rarity);
    if (entry.earnedAt !== null) {
        const date = formatDateOnly(entry.earnedAt, SHORT_DATE);
        return `${rarity} · Earned ${date ?? entry.earnedAt}`;
    }
    return `${rarity} · ${entryProgress(entry) ?? 'Not earned yet'}`;
}
