import type { Href } from 'expo-router';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import type { FeatureName } from '@/shared/config/feature-flags/registry';
import { routes } from '@/shared/config/routes';
import { openLink } from '@/shared/lib/open-link';

const SUPPORT_URL = 'mailto:support@greyball.com';
const PRIVACY_URL = 'https://greyball.com/privacy-policy';
const TERMS_URL = 'https://greyball.com/privacy-policy-and-terms';
const ABOUT_URL = 'https://greyball.com/about-us';

export interface SettingsRowConfig {
    key: string;
    label: string;
    value?: string;
    href?: Href;
    onPress?: () => void;
    offline?: boolean;
}

export interface SettingsGroupConfig {
    title: string;
    rows: SettingsRowConfig[];
}

type RowDraft = SettingsRowConfig & { flags?: FeatureName[] };

interface BuildInput {
    signedIn: boolean;
    online: boolean;
    userName: string | undefined;
    notificationsValue: string | undefined;
    unitsValue: string;
    offlineDataValue: string | undefined;
    onNeedsConnection: () => void;
}

function visible(rows: RowDraft[]): SettingsRowConfig[] {
    return rows
        .filter(row => (row.flags ?? []).every(isFeatureEnabled))
        .map(({ flags: _flags, ...row }) => row);
}

function accountRows(input: BuildInput): RowDraft[] {
    if (!input.signedIn) {
        return [];
    }
    const offline = !input.online;
    const onPress = offline ? input.onNeedsConnection : undefined;
    return [
        {
            key: 'edit-profile',
            label: 'Edit Profile',
            value: input.userName,
            href: routes.editProfile,
            offline,
            onPress,
        },
        {
            key: 'security',
            label: 'Security',
            value: 'Email, password, two-factor',
            href: routes.settings.security,
            flags: ['securitySettings'],
            offline,
            onPress,
        },
    ];
}

function signedInPreferenceRows(signedIn: boolean): RowDraft[] {
    if (!signedIn) {
        return [];
    }
    return [
        {
            key: 'predictions',
            label: 'Predictions',
            href: routes.settings.predictions,
            flags: ['predictionSettings'],
        },
    ];
}

function preferenceRows(input: BuildInput): RowDraft[] {
    return [
        {
            key: 'notifications',
            label: 'Notifications',
            value: input.notificationsValue,
            href: routes.settings.notifications,
            flags: ['pushNotifications'],
        },
        ...signedInPreferenceRows(input.signedIn),
        {
            key: 'favorites',
            label: 'Favorite Sports & Fighters',
            href: { pathname: routes.personalize, params: { from: 'settings' } },
            flags: ['personalize', 'onboarding'],
        },
        {
            key: 'language',
            label: 'Language',
            value: 'English',
            href: routes.settings.language,
        },
        {
            key: 'units',
            label: 'Units',
            value: input.unitsValue,
            href: routes.settings.units,
        },
        {
            key: 'offline-data',
            label: 'Offline Data',
            value: input.offlineDataValue,
            href: routes.settings.offlineData,
        },
    ];
}

const SUPPORT_LINKS = [
    { key: 'help', label: 'Help & Support', url: SUPPORT_URL },
    { key: 'privacy', label: 'Privacy Policy', url: PRIVACY_URL },
    { key: 'terms', label: 'Terms of Use', url: TERMS_URL },
    { key: 'about', label: 'About Greyball', url: ABOUT_URL },
];

const SUPPORT_ROWS: RowDraft[] = SUPPORT_LINKS.map(({ url, ...row }) => ({
    ...row,
    onPress: () => void openLink(url),
}));

export function buildSettingsGroups(input: BuildInput): SettingsGroupConfig[] {
    const groups: SettingsGroupConfig[] = [
        { title: 'Account', rows: visible(accountRows(input)) },
        { title: 'Preferences', rows: visible(preferenceRows(input)) },
        { title: 'Support & Legal', rows: visible(SUPPORT_ROWS) },
    ];
    return groups.filter(group => group.rows.length > 0);
}
