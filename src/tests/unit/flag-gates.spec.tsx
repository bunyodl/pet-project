import { screen, waitFor } from '@testing-library/react-native';
import type { ReactElement, ReactNode } from 'react';

import { NotificationsHeader } from '@/views/notifications/ui/notifications-header';
import { OrganizationRoster } from '@/views/organization/ui/organization-roster';
import { SavedView } from '@/views/saved/ui/saved-view';
import { SettingsView } from '@/views/settings/ui/settings-view';

import { GuestPromptCard } from '@/widgets/home-guest-prompt/ui/guest-prompt-card';

import { SecurityLink } from '@/features/profile-settings/ui/security-link';
import { toFighterResult } from '@/features/search-results/lib/to-fighter-result';
import { useSearchResults } from '@/features/search-results/model/hooks/use-search-results';
import { SearchResultRow } from '@/features/search-results/ui/search-result-row';

import type { FighterSummaryResponse } from '@/entities/fighter';

import { organizationRosterData } from '@/shared/api/mock/organization-roster/organization-roster-data';
import { enabledFeatures } from '@/shared/config/feature-flags/enabled-features';
import type { FeatureName } from '@/shared/config/feature-flags/registry';
import { SITE_GATES } from '@/shared/config/route-gates/site-gates';

import { fixture } from '@/tests/mocks/fixtures';
import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import { renderHookWithProviders, renderWithProviders } from '@/tests/mocks/render-with-providers';

jest.mock('expo-router', () => ({
    Link: ({ children }: { children: ReactNode }) => children,
    useRouter: () => ({ push: jest.fn(), navigate: jest.fn() }),
    useFocusEffect: jest.fn(),
}));
jest.mock('@/entities/user', () => ({
    useGetCurrentUser: () => ({ data: { id: 1 } }),
}));
jest.mock('@/views/settings/model/hooks/use-settings-groups', () => ({
    useSettingsGroups: () => [],
}));
jest.mock('@/features/auth-sign-out', () => ({ SignOutButton: () => null }));
jest.mock('@/features/delete-account', () => {
    const { View } = jest.requireActual('react-native');
    return { DeleteAccountButton: () => <View aria-label="Delete Account" /> };
});
jest.mock('@/views/saved/ui/saved-events-tab', () => ({ SavedEventsTab: () => null }));
jest.mock('@/views/saved/ui/followed-tab', () => ({ FollowedTab: () => null }));

function turnOff(name: FeatureName) {
    jest.replaceProperty(enabledFeatures, name, false);
}

afterEach(() => jest.restoreAllMocks());

describe('feature flag gates', () => {
    it('gates each list route by its own feature, not by explore', () => {
        const flagOf = (screen: string) =>
            SITE_GATES.find(gate => gate.screens.includes(screen))?.flag;

        expect(flagOf('explore/index')).toBe('explore');
        expect(flagOf('explore/fighters')).toBe('fighters');
        expect(flagOf('explore/organizations')).toBe('organizations');
        expect(flagOf('explore/events')).toBe('events');
    });

    it.each<[FeatureName, string, () => ReactElement]>([
        ['signUp', 'Create Account', () => <GuestPromptCard onDismiss={jest.fn()} />],
        ['accountDeletion', 'Delete Account', () => <SettingsView />],
        ['securitySettings', 'Security', () => <SecurityLink />],
        [
            'pushNotifications',
            'Notification settings',
            () => <NotificationsHeader onMarkAllRead={jest.fn()} />,
        ],
        [
            'fighters',
            'Roster',
            () => <OrganizationRoster roster={organizationRosterData.roster} fightersCount={9} />,
        ],
    ])('hides the %s entry point when its flag is off', async (flag, label, render) => {
        const view = await renderWithProviders(render());
        const shown = () =>
            screen.queryAllByLabelText(label).length + screen.queryAllByText(label).length;
        expect(shown()).toBeGreaterThan(0);

        await view.unmount();
        turnOff(flag);
        await renderWithProviders(render());
        expect(shown()).toBe(0);
    });

    it('shows only the Saved tabs whose flags are on', async () => {
        turnOff('follow');
        await renderWithProviders(<SavedView />);

        expect(screen.getByRole('tab', { name: 'Events' })).toBeTruthy();
        expect(screen.queryByRole('tab', { name: 'Fighters' })).toBeNull();
        expect(screen.queryByRole('tab', { name: 'Orgs' })).toBeNull();
    });

    it('renders a fighter row without a link when fighters is off', async () => {
        const fighter = fixture<{ data: { fighters: FighterSummaryResponse[] } }>(
            'fighter/get-fighters/search',
        ).data.fighters[0] as FighterSummaryResponse;
        const row = () => <SearchResultRow result={toFighterResult(fighter)} onOpen={jest.fn()} />;
        const view = await renderWithProviders(row());
        expect(screen.getByRole('link')).toBeTruthy();

        await view.unmount();
        turnOff('fighters');
        await renderWithProviders(row());
        expect(screen.getByText(fighter.fullName)).toBeTruthy();
        expect(screen.queryByRole('link')).toBeNull();
    });

    it('does not search a kind whose flag is off and drops its scope', async () => {
        turnOff('fighters');
        const api = mockApi()
            .on('GET', '/fighters', jsonFixture('fighter/get-fighters/search'))
            .on('GET', '/organizations', jsonFixture('organization/get-organizations/list'))
            .on('GET', '/events', jsonFixture('event/get-events/search-fullname'));
        const { result } = await renderHookWithProviders(() =>
            useSearchResults({ query: 'Chimaev', scope: 'all' }),
        );
        await waitFor(() => expect(api.callsTo('GET', '/events').length).toBeGreaterThan(0));

        expect(result.current.scopes.map(scope => scope.value)).toEqual([
            'all',
            'events',
            'organizations',
        ]);
        expect(api.callsTo('GET', '/fighters')).toHaveLength(0);
        expect(result.current.rows.some(row => row.key.startsWith('fighters'))).toBe(false);
    });
});
