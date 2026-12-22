import type { ScreenGate } from './screen-gate';

export const SETTINGS_GATES: ScreenGate[] = [
    {
        flag: 'profileSettings',
        screens: [
            'me/settings/index',
            'me/settings/units',
            'me/settings/language',
            'me/settings/offline-data',
        ],
    },
    { flag: 'pushNotifications', screens: ['me/settings/notifications'] },
];
