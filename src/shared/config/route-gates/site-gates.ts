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
    {
        flag: 'profileSettings',
        screens: [
            'me/edit',
            'me/settings/index',
            'me/settings/units',
            'me/settings/language',
            'me/settings/offline-data',
        ],
    },
    { flag: 'pushNotifications', screens: ['me/settings/notifications'] },
    { flag: 'securitySettings', screens: ['me/settings/security'] },
    { flag: 'predictionSettings', screens: ['me/settings/predictions'] },
    {
        flag: 'twoFactor',
        screens: [
            'me/settings/two-factor/start',
            'me/settings/two-factor/open-app',
            'me/settings/two-factor/qr',
            'me/settings/two-factor/key',
            'me/settings/two-factor/verify',
            'me/settings/two-factor/backup',
            'me/settings/two-factor/done',
            'me/settings/two-factor/manage',
            'me/settings/two-factor/off',
        ],
    },
    { flag: 'myPredictions', screens: ['me/predictions'] },
    { flag: 'achievements', screens: ['me/achievements'] },
    { flag: 'saved', screens: ['me/saved'] },
    { flag: 'notificationsFeed', screens: ['notifications'] },
];
