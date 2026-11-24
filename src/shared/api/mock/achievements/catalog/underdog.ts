import type { AchievementDef } from '@/shared/api/mock/achievements/achievements';

export const underdog: AchievementDef[] = [
    {
        id: 'underdog-hunter-5',
        category: 'Underdog',
        name: 'Underdog Hunter',
        rarity: 'rare',
        icon: 'zap',
        rule: 'Call 5 underdog winners.',
        target: 5,
        tierLabel: '5',
    },
    {
        id: 'underdog-hunter-25',
        category: 'Underdog',
        name: 'Underdog Hunter',
        rarity: 'rare',
        icon: 'zap',
        rule: 'Call 25 underdog winners.',
        target: 25,
        tierLabel: '25',
    },
    {
        id: 'underdog-hunter-100',
        category: 'Underdog',
        name: 'Underdog Hunter',
        rarity: 'epic',
        icon: 'zap',
        rule: 'Call 100 underdog winners.',
        target: 100,
        tierLabel: '100',
    },
    {
        id: 'giant-slayer',
        category: 'Underdog',
        name: 'Giant Slayer',
        rarity: 'epic',
        icon: 'zap',
        rule: 'Call an underdog who had under 20% of the votes.',
    },
];
