import type { AchievementDef } from '@/shared/api/mock/achievements/achievements';

export const loyalty: AchievementDef[] = [
    {
        id: 'fight-week',
        category: 'Loyalty',
        name: 'Fight Week',
        rarity: 'common',
        icon: 'calendar',
        rule: 'Predict on 4 weekends in a row.',
        target: 4,
    },
    {
        id: 'org-loyalist',
        category: 'Loyalty',
        name: 'Org Loyalist',
        rarity: 'rare',
        icon: 'flag',
        rule: 'Predict every event of one organization in a season.',
    },
    {
        id: 'one-year',
        category: 'Loyalty',
        name: '1 Year on Greyball',
        rarity: 'rare',
        icon: 'calendar',
        rule: 'Keep your account active for a year.',
    },
];
