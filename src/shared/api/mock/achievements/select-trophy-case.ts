import type {
    AchievementEntry,
    AchievementRarity,
} from '@/shared/api/mock/achievements/achievements';

export const TROPHY_CASE_SIZE = 3;

const RARITY_ORDER: Record<AchievementRarity, number> = {
    common: 0,
    rare: 1,
    epic: 2,
    legendary: 3,
};

function byRarest(a: AchievementEntry, b: AchievementEntry): number {
    return (
        RARITY_ORDER[b.rarity] - RARITY_ORDER[a.rarity] ||
        a.holderShare - b.holderShare
    );
}

export function selectTrophyCase(
    entries: AchievementEntry[],
    pinnedIds: string[],
): AchievementEntry[] {
    const earned = entries.filter(entry => entry.earnedAt !== null);
    const pinned = pinnedIds
        .map(id => earned.find(entry => entry.id === id))
        .filter(entry => entry !== undefined);
    const shown = pinned.length > 0 ? pinned : [...earned].sort(byRarest);
    return shown.slice(0, TROPHY_CASE_SIZE);
}
