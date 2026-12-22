import type { ScreenGate } from './screen-gate';

export const ACCOUNT_GATES: ScreenGate[] = [
    { flag: 'profileSettings', screens: ['me/edit'] },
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
    { flag: 'saved', screens: ['me/saved'] },
    { flag: 'notificationsFeed', screens: ['notifications'] },
];
