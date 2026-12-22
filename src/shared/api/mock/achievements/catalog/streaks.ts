import type { AchievementDef } from '@/shared/api/mock/achievements/achievements';

export const streaks: AchievementDef[] = [
    {
        id: 'streak-5',
        category: 'Streaks',
        name: 'Streak 5',
        rarity: 'rare',
        icon: 'flame',
        rule: '5 correct picks in a row.',
        target: 5,
        tierLabel: '5',
    },
    {
        id: 'streak-10',
        category: 'Streaks',
        name: 'Streak 10',
        rarity: 'epic',
        icon: 'flame',
        rule: '10 correct picks in a row.',
        target: 10,
        tierLabel: '10',
    },
    {
        id: 'streak-20',
        category: 'Streaks',
        name: 'Streak 20',
        rarity: 'epic',
        icon: 'flame',
        rule: '20 correct picks in a row.',
        target: 20,
        tierLabel: '20',
    },
    {
        id: 'streak-50',
        category: 'Streaks',
        name: 'Streak 50',
        rarity: 'legendary',
        icon: 'flame',
        rule: '50 correct picks in a row.',
        target: 50,
        tierLabel: '50',
    },
];
