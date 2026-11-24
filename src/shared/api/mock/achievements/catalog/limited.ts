import type { AchievementDef } from '@/shared/api/mock/achievements/achievements';

export const limited: AchievementDef[] = [
    {
        id: 'founding-fan',
        category: 'Limited',
        name: 'Founding Fan',
        rarity: 'legendary',
        icon: 'flag',
        rule: 'Predicted during the first season. Never available again.',
    },
];
