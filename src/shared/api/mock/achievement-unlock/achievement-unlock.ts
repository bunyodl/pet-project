import type { AchievementRarity } from '@/shared/api/mock/achievements/achievements';
import type { BadgeIconName } from '@/shared/ui/achievement-badge-palette';

export interface EarnedAchievement {
    id: string;
    name: string;
    icon: BadgeIconName;
    rarity: AchievementRarity;
    holderShare: number;
    unlockedTonight: boolean;
}

export interface AchievementUnlock extends EarnedAchievement {
    story: string;
}

export interface AchievementUnlockSeed {
    earnedTonightIds: string[];
    unlockId: string;
    story: string;
}
