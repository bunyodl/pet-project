import type { ScreenGate } from './screen-gate';

export const SITE_GATES: ScreenGate[] = [
    { flag: 'events', screens: ['events-hub', 'explore/events'] },
    { flag: 'eventDetails', screens: ['events/[eventSlug]'] },
    { flag: 'fightScreen', screens: ['fights/[fightId]'] },
    { flag: 'fighters', screens: ['fighters/[fighterSlug]', 'explore/fighters'] },
    {
        flag: 'organizations',
        screens: ['organizations/[organizationSlug]', 'explore/organizations'],
    },
    { flag: 'explore', screens: ['explore/index'] },
    { flag: 'rankings', screens: ['rankings'] },
    { flag: 'seasonLeaderboard', screens: ['leaderboard'] },
    { flag: 'profile', screens: ['me/index'] },
    { flag: 'myPredictions', screens: ['me/predictions'] },
    { flag: 'achievements', screens: ['me/achievements'] },
];
