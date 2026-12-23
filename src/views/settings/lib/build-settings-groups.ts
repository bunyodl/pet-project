import type { Href } from 'expo-router';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import type { FeatureName } from '@/shared/config/feature-flags/registry';
import { routes } from '@/shared/config/routes';
import { openLink } from '@/shared/lib/open-link';

const SUPPORT_URL = 'mailto:support@greyball.com';
const PRIVACY_URL = 'https://greyball.com/privacy-policy';
const TERMS_URL = 'https://greyball.com/privacy-policy-and-terms';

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

export function buildSettingsGroups(input: BuildInput): SettingsGroupConfig[] {
    const offline = !input.online;
    const onPress = offline ? input.onNeedsConnection : undefined;
    const groups: SettingsGroupConfig[] = [
        {
            title: 'Account',
            rows: input.signedIn
                ? visible([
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
                  ])
                : [],
        },
        {
            title: 'Preferences',
            rows: visible([
                {
                    key: 'notifications',
                    label: 'Notifications',
                    value: input.notificationsValue,
                    href: routes.settings.notifications,
                    flags: ['pushNotifications'],
                },
                ...(input.signedIn
                    ? [
                          {
                              key: 'predictions',
                              label: 'Predictions',
                              href: routes.settings.predictions,
                              flags: ['predictionSettings'],
                          } satisfies RowDraft,
                      ]
                    : []),
                {
                    key: 'favorites',
                    label: 'Favorite Sports & Fighters',
                    href: routes.personalize,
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
            ]),
        },
        {
            title: 'Support & Legal',
            rows: visible([
                {
                    key: 'help',
                    label: 'Help & Support',
                    onPress: () => void openLink(SUPPORT_URL),
                },
                {
                    key: 'privacy',
                    label: 'Privacy Policy',
                    onPress: () => void openLink(PRIVACY_URL),
                },
                {
                    key: 'terms',
                    label: 'Terms of Use',
                    onPress: () => void openLink(TERMS_URL),
                },
                {
                    key: 'about',
                    label: 'About Greyball',
                    href: routes.intro1,
                    flags: ['onboarding'],
                },
            ]),
        },
    ];
    return groups.filter(group => group.rows.length > 0);
}
