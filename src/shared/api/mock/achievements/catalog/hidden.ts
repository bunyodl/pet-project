import type { AchievementDef } from '@/shared/api/mock/achievements/achievements';

export const hidden: AchievementDef[] = [
    {
        id: 'lone-wolf',
        category: 'Hidden',
        name: 'Lone Wolf',
        rarity: 'epic',
        icon: 'user',
        rule: 'You were the only person to pick the right winner of a fight.',
    },
    {
        id: 'against-the-world',
        category: 'Hidden',
        name: 'Against the World',
        rarity: 'epic',
        icon: 'crosshair',
        rule: 'Call a winner that fewer than 5% of fans picked.',
    },
    {
        id: 'buzzer-beater',
        category: 'Hidden',
        name: 'Buzzer Beater',
        rarity: 'rare',
        icon: 'clock',
        rule: 'Place a correct pick in the last 5 minutes before lock.',
    },
    {
        id: 'comeback-kid',
        category: 'Hidden',
        name: 'Comeback Kid',
        rarity: 'rare',
        icon: 'flame',
        rule: 'Get 5 correct in a row right after 5 wrong in a row.',
    },
    {
        id: 'main-event-sniper',
        category: 'Hidden',
        name: 'Main Event Sniper',
        rarity: 'epic',
        icon: 'crosshair',
        rule: 'Get the winner and the method right on 10 main events.',
    },
];
