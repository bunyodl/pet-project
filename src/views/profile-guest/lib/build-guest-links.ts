import type { Href } from 'expo-router';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import type { FeatureName } from '@/shared/config/feature-flags/registry';
import { routes } from '@/shared/config/routes';
import { openLink } from '@/shared/lib/open-link';

import {
    PRIVACY_URL,
    SUPPORT_URL,
    TERMS_URL,
} from '../config/profile-guest-config';

export type GuestLink = {
    key: string;
    label: string;
    value?: string;
    href?: Href;
    onPress?: () => void;
};

type GuestLinkDraft = GuestLink & { flag?: FeatureName };

export function buildGuestLinks(
    notificationsValue: string | undefined,
): GuestLink[] {
    const drafts: GuestLinkDraft[] = [
        {
            key: 'settings',
            label: 'App Settings',
            href: routes.settings.index,
            flag: 'profileSettings',
        },
        {
            key: 'notifications',
            label: 'Notifications',
            value: notificationsValue,
            href: routes.settings.notifications,
            flag: 'pushNotifications',
        },
        {
            key: 'help',
            label: 'Help & Support',
            onPress: () => void openLink(SUPPORT_URL),
        },
        {
            key: 'about',
            label: 'About Greyball',
            href: routes.intro1,
            flag: 'onboarding',
        },
        {
            key: 'privacy',
            label: 'Privacy Policy',
            onPress: () => void openLink(PRIVACY_URL),
        },
        {
            key: 'terms',
            label: 'Terms of Service',
            onPress: () => void openLink(TERMS_URL),
        },
    ];

    return drafts
        .filter(
            draft => draft.flag === undefined || isFeatureEnabled(draft.flag),
        )
        .map(({ flag: _flag, ...link }) => link);
}
