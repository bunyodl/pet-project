import type { ScreenGate } from './screen-gate';

export const SITE_GATES: ScreenGate[] = [
    { flag: 'events', screens: ['events-hub'] },
    { flag: 'eventDetails', screens: ['events/[eventSlug]'] },
    { flag: 'fightScreen', screens: ['fights/[fightId]'] },
    { flag: 'fighters', screens: ['fighters/[fighterSlug]'] },
    { flag: 'organizations', screens: ['organizations/[organizationSlug]'] },
    {
        flag: 'explore',
        screens: [
            'explore/index',
            'explore/events',
            'explore/fighters',
            'explore/organizations',
        ],
    },
    { flag: 'rankings', screens: ['rankings'] },
    { flag: 'seasonLeaderboard', screens: ['leaderboard'] },
    { flag: 'profile', screens: ['me/index'] },
    { flag: 'myPredictions', screens: ['me/predictions'] },
    { flag: 'achievements', screens: ['me/achievements'] },
];
