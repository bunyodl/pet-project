import type { BadgeIconName } from '@/shared/ui/achievement-badge-palette';

export const ACHIEVEMENT_CATEGORIES = [
    'Milestones',
    'Precision',
    'Underdog',
    'Streaks',
    'Judging',
    'Loyalty',
    'Seasonal',
    'Limited',
    'Hidden',
] as const;

export type AchievementCategory = (typeof ACHIEVEMENT_CATEGORIES)[number];

export type AchievementRarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface AchievementDef {
    id: string;
    category: AchievementCategory;
    name: string;
    rarity: AchievementRarity;
    icon: BadgeIconName;
    rule: string;
    target?: number;
    tierLabel?: string;
}

export interface AchievementProgress {
    holderShare: number;
    current?: number;
    earnedAt?: string;
}

export interface AchievementEntry extends AchievementDef {
    holderShare: number;
    current: number;
    earnedAt: string | null;
}
