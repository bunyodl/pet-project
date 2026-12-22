import type {
    BadgeIconName,
    Rarity,
} from '@/shared/ui/achievement-badge-palette';
import type { TierName } from '@/shared/ui/tier-medal';

export type LeaderboardListEntry = {
    userId: string;
    rank: number;
    name: string;
    tier: TierName;
    detail: string;
    valueLabel: string;
    achievement: { name: string; icon: BadgeIconName; rarity: Rarity } | null;
};
