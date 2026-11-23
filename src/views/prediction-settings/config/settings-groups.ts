import type { PredictionSettings } from '@/shared/api/mock/prediction-settings/prediction-settings';
import type { FeatureName } from '@/shared/config/feature-flags/registry';

export interface SettingRow {
    key: keyof PredictionSettings;
    label: string;
    description: string;
}

export interface SettingsGroupConfig {
    title: string;
    anyFlag: FeatureName[];
    rows: SettingRow[];
}

export const SETTINGS_GROUPS: SettingsGroupConfig[] = [
    {
        title: 'Notifications',
        anyFlag: ['pushNotifications'],
        rows: [
            {
                key: 'picksAreLive',
                label: 'Picks Are Live',
                description: 'An event you follow opens for predictions',
            },
            {
                key: 'picksLockSoon',
                label: 'Picks Lock Soon',
                description:
                    'Before an event you haven’t finished picking closes',
            },
            {
                key: 'myResults',
                label: 'My Results',
                description: 'How your picks did, bout by bout',
            },
            {
                key: 'achievements',
                label: 'Achievements & Level-Ups',
                description: 'When you unlock something new',
            },
            {
                key: 'leaderboardMoves',
                label: 'Leaderboard Moves',
                description: 'Entering or leaving the top 500, or being passed',
            },
        ],
    },
    {
        title: 'Picking',
        anyFlag: ['predictionSettings'],
        rows: [
            {
                key: 'blindPick',
                label: 'Blind Pick',
                description: 'Hide the community split until you’ve picked',
            },
            {
                key: 'confirmBeforeSubmitting',
                label: 'Confirm Before Submitting',
                description: 'Ask once more before locking a pick',
            },
        ],
    },
    {
        title: 'Scoring Fights',
        anyFlag: ['roundScoringLive', 'roundScoringAfterFight'],
        rows: [
            {
                key: 'scoreBlind',
                label: 'Score Blind',
                description:
                    'Hide round stats while you score. You can still tap Show.',
            },
        ],
    },
    {
        title: 'Privacy',
        anyFlag: ['privacySettings'],
        rows: [
            {
                key: 'showPicksPublicly',
                label: 'Show My Picks Publicly',
                description: 'Others can see your picks on your profile',
            },
            {
                key: 'showOnLeaderboards',
                label: 'Show Me on Leaderboards',
                description: 'Turn off to compete privately',
            },
            {
                key: 'publicTrophyCase',
                label: 'Public Trophy Case',
                description: 'Show your pinned achievements',
            },
        ],
    },
    {
        title: 'Sound & Vibration',
        anyFlag: ['predictionSettings'],
        rows: [
            {
                key: 'sounds',
                label: 'Sounds',
                description:
                    'A sound when results come in and achievements unlock',
            },
            {
                key: 'vibration',
                label: 'Vibration',
                description: 'A short buzz on the same moments',
            },
        ],
    },
];
