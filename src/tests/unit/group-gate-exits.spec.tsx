import { router, Stack } from 'expo-router';
import { act, renderRouter, screen } from 'expo-router/testing-library';
import type { ReactNode } from 'react';
import { Text } from 'react-native';

import { enabledFeatures } from '@/shared/config/feature-flags/enabled-features';
import type { FeatureName } from '@/shared/config/feature-flags/registry';
import { ACCOUNT_GATES } from '@/shared/config/route-gates/account-gates';
import { AUTH_GATES } from '@/shared/config/route-gates/auth-gates';
import type { ScreenGate } from '@/shared/config/route-gates/screen-gate';
import { SETTINGS_GATES } from '@/shared/config/route-gates/settings-gates';

import AccountLayout from '../../../app/(account)/_layout';
import AuthLayout from '../../../app/(auth)/_layout';
import OnboardingLayout from '../../../app/(onboarding)/_layout';
import SettingsLayout from '../../../app/(settings)/_layout';

function MockPassThrough({ children }: { children: ReactNode }) {
    return children;
}

jest.mock('@/entities/user', () => ({
    ...jest.requireActual('@/entities/user'),
    SessionGate: MockPassThrough,
    SignedOutOnly: MockPassThrough,
}));
jest.mock('@/views/auth-shell', () => ({ AuthShell: MockPassThrough }));
jest.mock('@/shared/ui/offline-banner', () => ({ OfflineBanner: () => null }));

function StackLayout() {
    return <Stack screenOptions={{ headerShown: false }} />;
}

const SITE = {
    _layout: { default: StackLayout, unstable_settings: { anchor: '(site)' } },
    '(site)/_layout': { default: StackLayout, unstable_settings: { anchor: 'index' } },
    '(site)/index': () => <Text>Home</Text>,
    '(site)/events-hub': () => <Text>Events</Text>,
};

const ONBOARDING = ['intro-1', 'intro-2', 'intro-3', 'welcome', 'personalize', 'notif-prime'];

function namesOf(gates: ScreenGate[]): string[] {
    return gates.flatMap(({ screens }) => screens);
}

interface GroupCase {
    group: string;
    layout: () => ReactNode;
    screens: string[];
    open: string;
    gated: string;
    flag: FeatureName;
}

const CASES: GroupCase[] = [
    {
        group: '(account)',
        layout: AccountLayout,
        screens: namesOf(ACCOUNT_GATES),
        open: 'me/edit',
        gated: 'me/settings/security',
        flag: 'securitySettings',
    },
    {
        group: '(settings)',
        layout: SettingsLayout,
        screens: namesOf(SETTINGS_GATES),
        open: 'me/settings/index',
        gated: 'me/settings/notifications',
        flag: 'pushNotifications',
    },
    {
        group: '(auth)',
        layout: AuthLayout,
        screens: namesOf(AUTH_GATES),
        open: 'sign-in',
        gated: 'sign-up',
        flag: 'signUp',
    },
    {
        group: '(onboarding)',
        layout: OnboardingLayout,
        screens: ONBOARDING,
        open: 'intro-1',
        gated: 'personalize',
        flag: 'personalize',
    },
];

afterEach(() => jest.restoreAllMocks());

describe.each(CASES)(
    '$group screen with its flag off',
    ({ group, layout, screens, open, gated, flag }) => {
        const routes = {
            ...SITE,
            [`${group}/_layout`]: layout,
            ...Object.fromEntries(
                screens.map(name => [`${group}/${name}`, () => <Text>{name}</Text>]),
            ),
        };

        beforeEach(() => {
            for (const name of Object.keys(enabledFeatures) as FeatureName[]) {
                jest.replaceProperty(enabledFeatures, name, name !== flag);
            }
        });

        it('opens Home from a cold link, not the first open screen', async () => {
            const result = await renderRouter(routes, { initialUrl: `/${gated}` });

            expect(result.getPathname()).toBe('/');
            expect(screen.getByText('Home')).toBeOnTheScreen();
            expect(screen.queryByText(open)).toBeNull();
        });

        it('goes back to the screen it was opened from', async () => {
            const result = await renderRouter(routes, { initialUrl: '/events-hub' });
            await act(() => router.push(`/${gated}`));

            expect(result.getPathname()).toBe('/events-hub');
            expect(screen.getByText('Events')).toBeOnTheScreen();
        });

        it('opens the screen when its flag is on', async () => {
            jest.replaceProperty(enabledFeatures, flag, true);
            const result = await renderRouter(routes, { initialUrl: `/${gated}` });

            expect(result.getPathname()).toBe(`/${gated}`);
            expect(screen.getByText(gated)).toBeOnTheScreen();
        });
    },
);
