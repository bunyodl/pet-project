import type { AchievementRarity } from '@/shared/api/mock/achievements/achievements';
import { formatHolderShare } from '@/shared/api/mock/achievements/holder-share';

const ROUND_ABOVE = 10;

function rarityName(rarity: AchievementRarity): string {
    return rarity.charAt(0).toUpperCase() + rarity.slice(1);
}

export function rarityShortLabel(
    rarity: AchievementRarity,
    share: number,
): string {
    const shown =
        share >= ROUND_ABOVE ? Math.round(share) : Number(share.toFixed(1));
    return `${rarityName(rarity)} · ${String(shown)}%`;
}

export function rarityPlayersLabel(
    rarity: AchievementRarity,
    share: number,
): string {
    return `${rarityName(rarity)} · ${formatHolderShare(share)}`;
}
