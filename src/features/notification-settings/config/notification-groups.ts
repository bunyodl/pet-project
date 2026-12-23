import type { NotificationSettings } from '@/shared/api/mock/notification-settings/notification-settings';

export type SwitchKey = Exclude<keyof NotificationSettings, 'defaultReminderLeadMinutes'>;

export interface SwitchRowConfig {
    key: SwitchKey;
    label: string;
    description: string;
}

export interface SwitchGroupConfig {
    title: string;
    rows: SwitchRowConfig[];
    signedInOnly?: boolean;
}

export const GENERAL_GROUP: SwitchGroupConfig = {
    title: 'General',
    rows: [
        {
            key: 'push',
            label: 'Push Notifications',
            description: 'Allow Greyball to notify you',
        },
    ],
};

export const OTHER_GROUPS: SwitchGroupConfig[] = [
    {
        title: 'Fight Night',
        rows: [
            {
                key: 'eventReminders',
                label: 'Event Reminders',
                description: 'For events you saved',
            },
            {
                key: 'mainCardStarting',
                label: 'Main Card Starting',
                description: 'When a saved event goes live',
            },
        ],
    },
    {
        title: 'Fighters & Organizations',
        rows: [
            {
                key: 'fightResults',
                label: 'Fight Results',
                description: 'When fighters you follow compete',
            },
            {
                key: 'newBouts',
                label: 'New Bouts',
                description: 'When they get booked',
            },
            {
                key: 'cardChanges',
                label: 'Card Changes',
                description: 'Replacements and cancellations',
            },
        ],
    },
    {
        title: 'Email',
        signedInOnly: true,
        rows: [
            {
                key: 'weeklyDigestEmail',
                label: 'Weekly Digest',
                description: 'Upcoming events near you',
            },
        ],
    },
];

export const REMIND_LEADS = [
    { minutes: 15, label: '15 min before' },
    { minutes: 60, label: '1 hr before' },
    { minutes: 1440, label: '1 day before' },
] as const;
